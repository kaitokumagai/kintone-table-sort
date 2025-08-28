/**
 * @fileoverview 20_SRwiki_Fdchg.js
 * レコード新規作成・編集画面表示時の処理
 */

import { SRWikiFunctions } from "../functions/SRwiki_Functions";

/**
 * レコードの値変更時
 */
export const onEventsChangeNotationMethod = (
  event: KintoneTypes.kintoneEventType
) => {
  /* 表示制御 */
  SRWikiFunctions().RelatedMarkdownDisp(event);
  return event;
};
