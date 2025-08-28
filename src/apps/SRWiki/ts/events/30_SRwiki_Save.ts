/**
 * @fileoverview 00_SRwiki_Save.js
 * レコード詳細画面表示時の処理
 */
import { SRWikiFunctions } from "../functions/SRwiki_Functions";
import { SRWikiManage } from "../functions/SRWiki_Manage";

/**
 * レコード保存時
 */
export const onEventsSubmit = (event: KintoneTypes.kintoneEventType) => {
  /* 条件付値転記処理 */
  SRWikiFunctions().conditionalTranscribeData(
    event,
    SRWikiManage().APL_CONDITIONAL_COPY_FIELDS
  );

  /* 値転記処理 */
  SRWikiFunctions().transcribeData(event, SRWikiManage().APL_COPY_FIELDS);

  return event;
};
