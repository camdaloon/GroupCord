const axios = require("axios");

const {
  getBridgeByDiscordChannel,
} = require("../../database/database");

const uploadImageToGroupMe = require(
  "../../groupme/uploadImage"
);

const GROUPME_BOT_POST_URL =
  "https://api.groupme.com/v3/bots/post";

module.exports = (client) => {
  client.on("messageCreate", async (message) => {
    // Ignore other bots, webhooks, and direct messages.
    if (
      (message.author.bot && message.author.id !== "1575255117597253844") ||
      message.webhookId ||
      !message.guild
    ) {
      return;
    }

    const bridge = getBridgeByDiscordChannel(
      message.guild.id,
      message.channel.id
    );

    // Ignore Discord channels that are not connected.
    if (!bridge) {
      return;
    }

    try {
      const attachments = [
        ...message.attachments.values(),
      ];

      const imageSources = [
        ...attachments
          .filter((attachment) =>
            attachment.contentType?.startsWith("image/")
          )
          .map((attachment) => ({
            url: attachment.url,
            contentType: attachment.contentType,
            name: attachment.name,
          })),
        ...message.embeds
          .filter((embed) => embed.image?.url)
          .map((embed) => {
            const imageUrl = new URL(embed.image.url);
            imageUrl.searchParams.set("width", "320");
            imageUrl.searchParams.set("height", "80");

            return {
              url: imageUrl.toString(),
              contentType: "image/png",
              name: "embedded image",
            };
          }),
      ];

      const otherAttachments = attachments.filter(
        (attachment) =>
          !attachment.contentType?.startsWith("image/")
      );

      const uploadedImages = [];

      // GroupMe bot posts reliably support one uploaded image.
      for (const image of imageSources.slice(0, 1)) {
        try {
          const groupMeImageUrl =
            await uploadImageToGroupMe(
              image.url,
              image.contentType
            );

          uploadedImages.push({
            type: "image",
            url: groupMeImageUrl,
          });
        } catch (error) {
          console.error(
            `Failed to upload Discord image "${image.name}" to GroupMe:`,
            error.response?.data || error.message
          );
        }
      }

      const extraUrls = [
        ...imageSources.slice(1).map((image) => image.url),
        ...otherAttachments.map(
          (attachment) => attachment.url
        ),
      ];

      const replyQuote = await buildReplyQuote(message);

      const displayName =
        message.member?.displayName ||
        message.author.displayName ||
        message.author.username;

      const convertedContent = convertCustomEmojis(
        message.content
      );

      const embedDescriptions = message.embeds
        .map((embed) => embed.description)
        .filter(Boolean)
        .map((description) => convertCustomEmojis(description));

      const forwardedText = [
        `💬 ${displayName}`,
        `#${message.channel.name}`,
        "",
        replyQuote,
        convertedContent,
        ...embedDescriptions,
        ...extraUrls,
      ]
        .filter(
          (part) =>
            part !== undefined &&
            part !== null &&
            part !== ""
        )
        .join("\n")
        .trim()
        .slice(0, 1000);

      if (!forwardedText && uploadedImages.length === 0) {
        return;
      }

      await axios.post(GROUPME_BOT_POST_URL, {
        bot_id: bridge.groupme_bot_id,
        text: forwardedText || "Image from Discord",
        attachments: uploadedImages,
      });

      console.log(
        `[Discord → GroupMe] #${message.channel.name} | ` +
          `${message.author.username}: ` +
          `${
            message.content ||
            `[${attachments.length} attachment(s)]`
          }`
      );
    } catch (error) {
      console.error(
        "Failed to forward Discord message to GroupMe:",
        error.response?.data || error.message
      );
    }
  });
};

/**
 * Builds a readable quote when the Discord message is a reply.
 */
async function buildReplyQuote(message) {
  if (!message.reference?.messageId) {
    return "";
  }

  try {
    const referencedMessage =
      await message.fetchReference();

    const referencedAuthor =
      referencedMessage.member?.displayName ||
      referencedMessage.author?.displayName ||
      referencedMessage.author?.username ||
      "Unknown user";

    let referencedContent = convertCustomEmojis(
      referencedMessage.content || ""
    );

    if (!referencedContent) {
      if (referencedMessage.attachments.size > 0) {
        referencedContent = "[attachment]";
      } else {
        referencedContent = "[message]";
      }
    }

    // Keep quotes short so the new message still fits GroupMe.
    referencedContent = referencedContent
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180);

    return [
      `↩️ Replying to ${referencedAuthor}:`,
      `> ${referencedContent}`,
      "",
    ].join("\n");
  } catch (error) {
    console.warn(
      "Could not load the replied-to Discord message:",
      error.message
    );

    return "↩️ Replying to an earlier message:\n";
  }
}

/**
 * Converts Discord custom emoji markup into usable image links.
 *
 * <:name:id>
 * <a:name:id>
 */
function convertCustomEmojis(text = "") {
  return text.replace(
    /<(a?):([a-zA-Z0-9_]+):(\d+)>/g,
    (match, animated, name, id) => {
      const extension = animated ? "gif" : "png";

      return (
        `:${name}: ` +
        `https://cdn.discordapp.com/emojis/${id}.${extension}`
      );
    }
  );
}