declare namespace KintoneTypes {
  interface Quote {
    mtxt_MainText: kintone.fieldTypes.MultiLineText;
    rgb_Status: kintone.fieldTypes.RadioButton;
    txt_SubCategory: kintone.fieldTypes.SingleLineText;
    rt_MainText: kintone.fieldTypes.RichText;
    txt_Title: kintone.fieldTypes.SingleLineText;
    txt_Category: kintone.fieldTypes.SingleLineText;
    txt_AdminChecked: kintone.fieldTypes.SingleLineText;
    txt_lu_Category: kintone.fieldTypes.Number;
    rgb_NotationMethod: kintone.fieldTypes.RadioButton;

    ckb_DeleteFlag: kintone.fieldTypes.CheckBox;
    os_BrowsableOrg: kintone.fieldTypes.OrganizationSelect;
    gs_BrowsableGruNotece: kintone.fieldTypes.GroupSelect;
    os_BrowsableOrgNotice: kintone.fieldTypes.OrganizationSelect;
    nm_BrowsableUserNotice: kintone.fieldTypes.UserSelect;
    os_AffiliatedDep: kintone.fieldTypes.OrganizationSelect;
    nm_BrowsableUser: kintone.fieldTypes.UserSelect;
    gs_BrowsableGru: kintone.fieldTypes.GroupSelect;
    att_File: kintone.fieldTypes.File;
    st_LinkView: {
      type: "SUBTABLE";
      value: Array<{
        id: string;
        value: {
          lk_RelatedLink: kintone.fieldTypes.Link;
        };
      }>;
    };
  }
  interface SavedQuote extends Quote {
    $id: kintone.fieldTypes.Id;
    $revision: kintone.fieldTypes.Revision;
    更新者: kintone.fieldTypes.Modifier;
    作成者: kintone.fieldTypes.Creator;
    レコード番号: kintone.fieldTypes.RecordNumber;
    更新日時: kintone.fieldTypes.UpdatedTime;
    作成日時: kintone.fieldTypes.CreatedTime;
  }

  interface KeyFieldsItem {
    keyField: KeyFieldItem;
    keyValues: Array<string>;
  }

  interface Conditions {
    keyFields: KeyFieldsItem[];
  }
  export type OptionValue = string; // 必要に応じて限定も可能

  // 個別フィールドの型
  export interface KeyFieldItem {
    code: string;
    name: string;
    type: string;
    options?: OptionValue[] | undefined;
  }

  // フィールド群の型
  export interface KeyField {
    readonly [key: string]: KeyFieldItem;
  }

  export interface CopyFieldsItem {
    copyDest: KintoneTypes.KeyFieldItem;
    copySource: KintoneTypes.KeyFieldItem | object;
    setValue: Array<KintoneTypes.KeyFieldItem>;
  }

  export interface MyConfig {
    conditions: {
      keyFields: KeyFieldsItem[];
    };
    copyFields: CopyFieldsItem[];
  }

  interface controlConfig {
    field: KeyFieldItem;
    flag: boolean;
  }

  interface authorizedControl {
    checkedFields: KeyFieldItem[];
    displayFields: controlConfig[];
  }

  export interface permission {
    [key: string]: { readField: boolean; editField: boolean };
  }

  export interface kintoneEventType {
    record: KintoneTypes.Quote;
    type: string | string[];
  }
}
