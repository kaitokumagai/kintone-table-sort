import { SRWikiManage } from "./ts/functions/SRWiki_Manage";
import { onEventsDetail } from "./ts/events/00_SRwiki_DetailShow";
import { onEventsCreateEdit } from "./ts/events/10_SRwiki_CreateEditShow";
import { onEventsSubmit } from "./ts/events/30_SRwiki_Save";
import { onEventsChangeNotationMethod } from "./ts/events/20_SRwiki_Fdchg";

kintone.events.on(
  SRWikiManage().DETAIL_EVENTS,
  async (event: KintoneTypes.kintoneEventType) => {
    onEventsDetail(event);
    return event;
  }
);

kintone.events.on(
  SRWikiManage().CREATE_EDIT_EVENTS,
  (event: KintoneTypes.kintoneEventType) => {
    onEventsCreateEdit(event);
    return event;
  }
);

kintone.events.on(
  SRWikiManage().APL_CHG_FIELDS.EVENTS_RGB_NOTATION_METHOD,
  (event: KintoneTypes.kintoneEventType) => {
    /* 表示制御 */
    onEventsChangeNotationMethod(event);
    return event;
  }
);

kintone.events.on(
  SRWikiManage().SUBMIT_EVENTS,
  (event: KintoneTypes.kintoneEventType) => {
    onEventsSubmit;
    return event;
  }
);
