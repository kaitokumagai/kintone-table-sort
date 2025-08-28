/**
 * @fileoverview 00_SRwiki_DetailShow.js
 * レコード詳細画面表示時の処理
 */

import { DispItems } from "./functions/SRwiki_DispItem";
import { SRWikiFunctions } from "./functions/SRwiki_Functions";
import { SRWikiManage } from "./functions/SRWiki_Manage";

export const detailEvent = kintone.events.on(
  [
    "app.record.detail.show",
    "app.record.print.show",
    "mobile.app.record.detail.show",
  ],
  async (event) => {
    /* 表示制御 */
    SRWikiFunctions().RelatedMarkdownDisp(event);

    /* マークダウン生成 */
    SRWikiFunctions().CreateMarkdown(event);

    /* 表示制御 */
    DispItems().hiddenControl(SRWikiManage().DETAIL_HIDDEN_FIELDS);

    /* 権限による表示制御 */
    DispItems().hiddenAuthorizedControl(
      event,
      SRWikiManage().AUTHORIZED_VISIBLE_FIELDS
    );
    return event;
  }
);
