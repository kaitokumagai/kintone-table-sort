/**
 * @fileoverview 10_SRwiki_CreateEditShow.js
 * レコード新規作成・編集画面表示時の処理
 */
import { DispItems } from "../functions/SRwiki_DispItem";
import { SRWikiFunctions } from "../functions/SRwiki_Functions";
import { SRWikiManage } from "../functions/SRWiki_Manage";

/**
 * レコード新規作成・編集画面表示時
 */
export const onEventsCreateEdit = (event: KintoneTypes.kintoneEventType) => {
  /* 表示制御 */
  SRWikiFunctions().RelatedMarkdownDisp(event);

  /* マークダウン生成 */
  SRWikiFunctions().CreateMarkdown(event);

  /* プレビューボタン生成処理 */
  SRWikiFunctions().CreateKuc(SRWikiManage().APL_BTN.PREVIEW_BTN);

  /* 活性制御 */
  DispItems().disabledControl(event, SRWikiManage().DISABLED_FIELDS, true);

  /* 表示制御 */
  DispItems().hiddenControl(SRWikiManage().EDIT_HIDDEN_FIELDS);

  /* 権限による表示制御 */
  DispItems().hiddenAuthorizedControl(
    event,
    SRWikiManage().AUTHORIZED_VISIBLE_FIELDS
  );
  return event;
};
