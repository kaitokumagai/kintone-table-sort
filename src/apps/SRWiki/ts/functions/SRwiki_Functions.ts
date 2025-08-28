/*
 * Render Markdown sample
 * Copyright (c) 2020 Cybozu
 *
 * Licensed under the MIT License
 * https://opensource.org/license/mit/
 */
import { SRWikiManage } from "./SRWiki_Manage";
import { DispItems } from "./SRwiki_DispItem";
import { Button, MobileButton } from "kintone-ui-component";
import hljs from "highlight.js/lib/core";
import { marked } from "marked";
import markdown from "highlight.js/lib/languages/markdown";

hljs.registerLanguage("markdown", markdown);
// alias を追加
hljs.registerAliases("md", { languageName: "markdown" });

const {
  APL_FIELDS,
  APL_SPACE,
  APL_BTN,
  CONDITIONAL_MAIN_AREA,
  applyDetailStyle,
  applyEditStyleForNonCreator,
} = SRWikiManage();

export const SRWikiFunctions = () => {
  /**
   * 本文のフィールドの表示制御
   */
  const RelatedMarkdownDisp = (event: {
    record: KintoneTypes.Quote;
    type: string | string[];
  }) => {
    const record = event.record as KintoneTypes.Quote;

    const METHOD = APL_FIELDS.RGB_NOTATION_METHOD;
    const hiddenFields: string[] = [];

    // スペースフィールドを取得
    const spaceEl = kintone.app.record.getSpaceElement(
      APL_SPACE.SP_MARKDOWN_AREA.code
    );

    /* 新規・編集画面 */
    const methodValue = record.rgb_NotationMethod.value;

    /* スペースが存在しない場合returnする */
    if (!spaceEl) return;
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

  /**
   * マークダウン生成処理
   */
  const CreateMarkdown = (event: object) => {
    const spaceEl = kintone.app.record.getSpaceElement(
      APL_SPACE.SP_MARKDOWN_AREA.code
    );
    if (!spaceEl) return;

    spaceEl.classList.add("markdown-body");
    hljs.highlightAll();
    return event;
  };

  /**
   * KUC要素生成処理
   */
  const CreateKuc = (elem: {
    fieldType: string;
    makeElem: any;
    spcFlag: any;
    outputSpc: { code: string };
  }) => {
    if (elem.fieldType === "button") {
      const button = kintone.app.getId()
        ? new Button(elem.makeElem)
        : new MobileButton(elem.makeElem);

      const appendSpc = elem.spcFlag
        ? kintone.app.record.getSpaceElement(elem.outputSpc.code)
        : elem.outputSpc;

      if (!appendSpc) return;
      appendSpc.appendChild(button);
    }

    return elem;
  };

  /**
   * 値を別フィールドへの条件付き転記処理
   */
  const conditionalTranscribeData = (
    _event: object,
    copyFieldsArray: Array<any>
  ) => {
    for (const copyFieldObj of copyFieldsArray) {
      if (isConditionallyValid(_event, copyFieldObj.conditions.keyFields)) {
        transcribeData(_event, copyFieldObj.copyFields);
      }
    }
    return _event;
  };

  /**
   * 値を別フィールドへの転記処理
   */
  const transcribeData = (
    _event: { record: KintoneTypes.Quote },
    copyFields: Array<any>
  ) => {
    const record = _event.record as KintoneTypes.Quote;
    for (const copyField of copyFields) {
      record[copyField.copyDest.code].value = Object.keys(copyField.copySource)
        .length
        ? record[copyField.copySource.code].value
        : copyField.setValue;
    }
    return _event;
  };

  /**
   * 指定されたレコードが全ての条件に合致しているかをチェック
   */
  const isConditionallyValid = (
    _event: { record: KintoneTypes.Quote },
    configConditions: Array<any>
  ): boolean => {
    const record = _event.record as KintoneTypes.Quote;
    const MULTI_FIELDS = ["CHECK_BOX", "MULTI_SELECT"];

    for (const displayCond of configConditions) {
      let compFlag = false;

      if (MULTI_FIELDS.includes(displayCond.keyField.type)) {
        const values = record[displayCond.keyField.code]
          ? record[displayCond.keyField.code].value
          : [""];
        for (const value of displayCond.keyValues) {
          if (values.includes(value)) {
            compFlag = true;
            break;
          }
        }
      } else {
        compFlag = !!displayCond.keyValues.includes(
          record[displayCond.keyField.code].value
        );
      }

      if (!compFlag) return false;
    }
    return true;
  };

  /**
   * Markdownを適切に描画
   */
  const renderMarkdown = (text: any) => {
    return text ? marked.parse(text) : "";
  };
  return {
    RelatedMarkdownDisp,
    CreateMarkdown,
    CreateKuc,
    conditionalTranscribeData,
    transcribeData,
    isConditionallyValid,
    renderMarkdown,
  };
};

(() => {
  /**
   * 関数
   * @constructor
   */

  /* プレビューボタン押下時処理 */
  $(document).on("click", `#${APL_BTN.PREVIEW_BTN.makeElem.id}`, function () {
    const MAIN_AREA = APL_FIELDS.MTXT_MAIN_TEXT; // 記事本文(文字列複数行)フィールドコード
    const MAIN_AREA_RICH = APL_FIELDS.RT_MAIN_TEXT; // 記事本文(リッチエディター)フィールドコード
    const METHOD = APL_FIELDS.RGB_NOTATION_METHOD;
    const justRecord = kintone.app.record.get().record;
    // スペースフィールドを取得
    const spaceEl = kintone.app.record.getSpaceElement(
      APL_SPACE.SP_MARKDOWN_AREA.code
    );

    // 記載方法による区別
    if (justRecord[METHOD.code].value === METHOD.options[0]) {
      spaceEl.innerHTML = justRecord[MAIN_AREA.code].value
        ? marked.parse(justRecord[MAIN_AREA.code].value)
        : "";
    } else {
      spaceEl.innerHTML = justRecord[MAIN_AREA_RICH.code].value
        ? marked.parse(justRecord[MAIN_AREA_RICH.code].value)
        : "";
    }
    // Highlight.js の初期化
    hljs.highlightAll();
  });
})();
