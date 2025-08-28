import { SRWikiManage } from "./SRWiki_Manage";
import { DispItems } from "./SRwiki_DispItem";
import { marked } from "marked";
import hljs from "highlight.js/lib/core";

const {
  APL_FIELDS,
  APL_SPACE,
  CONDITIONAL_MAIN_AREA,
  applyDetailStyle,
  applyEditStyleForNonCreator,
} = SRWikiManage();

export const markdownControl = () => {
  /**
   * Markdownを適切に描画
   * @param {string| Promise<string>} text JSON型の
   * @returns {string} マークダウンの形式に変換した値、もしくはブランク
   */
  const renderMarkdown = (
    text: string | Promise<string>
  ): string | Promise<string> => {
    return text ? marked.parse(text) : "";
  };

  /**
   * マークダウン生成処理
   * @param {KintoneTypes.kintoneEventType} event kintoneのイベントオブジェクト
   * @returns {KintoneTypes.kintoneEventType} kintoneのイベントオブジェクト
   */
  const CreateMarkdown = (
    event: KintoneTypes.kintoneEventType
  ): KintoneTypes.kintoneEventType => {
    const spaceEl = kintone.app.record.getSpaceElement(
      APL_SPACE.SP_MARKDOWN_AREA.code
    );
    if (!spaceEl) return event;

    spaceEl.classList.add("markdown-body");
    hljs.highlightAll();
    return event;
  };

  /**
   * 本文のフィールドの表示制御
   */
  const RelatedMarkdownDisp = (
    event: KintoneTypes.kintoneEventType
  ): KintoneTypes.kintoneEventType => {
    const record = event.record;

    const METHOD = APL_FIELDS.RGB_NOTATION_METHOD;
    const hiddenFields: KintoneTypes.KeyFieldItem[] = [];

    // スペースフィールドを取得
    const spaceEl = kintone.app.record.getSpaceElement(
      APL_SPACE.SP_MARKDOWN_AREA.code
    );

    /* 新規・編集画面 */
    const methodValue = record.rgb_NotationMethod.value;

    /* スペースが存在しない場合returnする */
    if (!spaceEl) return event;
    if (METHOD.options?.[0] && methodValue === METHOD.options[0]) {
      spaceEl.innerHTML = renderMarkdown(record.mtxt_MainText.value);
      hiddenFields.push(CONDITIONAL_MAIN_AREA.MARK_DOWN);
    } else {
      spaceEl.innerHTML = renderMarkdown(record.rt_MainText.value);
      hiddenFields.push(CONDITIONAL_MAIN_AREA.PREVIEW);
    }

    /* 詳細画面 */
    if (event.type.includes("detail")) {
      hiddenFields.push(CONDITIONAL_MAIN_AREA.DETAIL);
      applyDetailStyle(spaceEl);
    }

    // 編集画面かつ作成者ではない場合
    if (event.type === "app.record.edit.show") {
      applyEditStyleForNonCreator(spaceEl);
    }

    DispItems().hiddenControl(hiddenFields.flat(Infinity));
    return event;
  };
};
