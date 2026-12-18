import * as assert from "node:assert";
import { describe, it } from "node:test";
import { example01 } from "../../src/compositions/slack_icon.js";

describe("slack_icon", () => {
  it("example01", () => {
    const block = example01();
    const expected = {
      type: "card",
      slack_icon: {
        type: "icon",
        name: "rocket",
      },
      title: {
        type: "mrkdwn",
        text: "Lumon Industries",
      },
      subtitle: {
        type: "mrkdwn",
        text: "Committed to work-life balance",
      },
      body: {
        type: "mrkdwn",
        text: "Please enjoy each card equally.",
      },
    };
    assert.deepStrictEqual(block, expected);
  });
});
