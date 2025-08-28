export const SRWikiManage = () => {
  /**
   * アプリフィールド情報
   */
  const APL_FIELDS: KintoneTypes.KeyField = {
    "RGB_STATUS": {
      "code": "rgb_Status",
      "name": "ステータス",
      "type": "RADIO_BUTTON",
      "options": ["公開", "限定公開", "非公開"],
    },
    "TXT_LU_CATEGORY": {
      "code": "txt_lu_Category",
      "name": "サブカテゴリ取得",
      "type": "LOOKUP",
    },
    "TXT_SUB_CATEGORY": {
      "code": "txt_SubCategory",
      "name": "サブカテゴリ",
      "type": "SINGLE_LINE_TEXT",
    },
    "TXT_TITLE": {
      "code": "txt_Title",
      "name": "タイトル",
      "type": "SINGLE_LINE_TEXT",
    },
    "RGB_NOTATION_METHOD": {
      "code": "rgb_NotationMethod",
      "name": "記載方法",
      "type": "RADIO_BUTTON",
      "options": ["マークダウン", "リッチテキスト"],
    },
    "MTXT_MAIN_TEXT": {
      "code": "mtxt_MainText",
      "name": "本文",
      "type": "MULTI_LINE_TEXT",
    },
    "RT_MAIN_TEXT": {
      "code": "rt_MainText",
      "name": "本文",
      "type": "RICH_TEXT",
    },
    "ATT_FILE": {
      "code": "att_File",
      "name": "添付ファイル",
      "type": "FILE",
    },
    "LK_RELATED_LINK": {
      "code": "lk_RelatedLink",
      "name": "関連リンク",
      "type": "LINK",
    },
    "GRU_BROWSABLE": {
      "code": "gru_Browsable",
      "name": "閲覧設定",
      "type": "GROUP",
    },
    "NM_BROWSABLE_USER": {
      "code": "nm_BrowsableUser",
      "name": "閲覧可能ユーザー",
      "type": "USER_SELECT",
    },
    "OS_BROWSABLE_ORG": {
      "code": "os_BrowsableOrg",
      "name": "閲覧可能組織",
      "type": "ORGANIZATION_SELECT",
    },
    "GS_BROWSABLE_GRU": {
      "code": "gs_BrowsableGru",
      "name": "閲覧可能グループ",
      "type": "GROUP_SELECT",
    },
    "GRU_SYSTEM_GROUP": {
      "code": "gru_SystemGroup",
      "name": "システム情報",
      "type": "GROUP",
    },
    "作成者": {
      "code": "作成者",
      "name": "作成者",
      "type": "CREATOR",
    },
    "作成日時": {
      "code": "作成日時",
      "name": "作成日時",
      "type": "CREATED_TIME",
    },
    "更新者": {
      "code": "更新者",
      "name": "更新者",
      "type": "MODIFIER",
    },
    "更新日時": {
      "code": "更新日時",
      "name": "更新日時",
      "type": "UPDATED_TIME",
    },
    "OS_AFFILIATED_DEP": {
      "code": "os_AffiliatedDep",
      "name": "所属部署",
      "type": "ORGANIZATION_SELECT",
    },
    "CKB_DELETE_FLAG": {
      "code": "ckb_DeleteFlag",
      "name": "削除",
      "type": "CHECK_BOX",
      "options": ["✓"],
    },
    "GRU_HIDDEN_GROUP": {
      "code": "gru_HiddenGroup",
      "name": "非表示グループ",
      "type": "GROUP",
    },
    "TXT_MAJOR_CATEGORY": {
      "code": "txt_MajorCategory",
      "name": "大分類",
      "type": "SINGLE_LINE_TEXT",
    },
    "TXT_MIDDLE_CATEGORY": {
      "code": "txt_MiddleCategory",
      "name": "中分類",
      "type": "SINGLE_LINE_TEXT",
    },
    "TXT_MINOR_CATEGORY": {
      "code": "txt_MinorCategory",
      "name": "小分類",
      "type": "SINGLE_LINE_TEXT",
    },
    "CTG_CATEGORY": {
      "code": "カテゴリー",
      "name": "カテゴリー",
      "type": "CATEGORY",
    },
    "NM_BROWSABLE_USER_NOTICE": {
      "code": "nm_BrowsableUserNotice",
      "name": "【通知用】閲覧可能ユーザー",
      "type": "USER_SELECT",
    },
    "OS_BROWSABLE_ORG_NOTICE": {
      "code": "os_BrowsableOrgNotice",
      "name": "【通知用】閲覧可能組織",
      "type": "ORGANIZATION_SELECT",
    },
    "GS_BROWSABLE_GRU_NOTICE": {
      "code": "gs_BrowsableGruNotece",
      "name": "【通知用】閲覧可能グループ",
      "type": "GROUP_SELECT",
    },
    "TXT_CATEGORY": {
      "code": "txt_Category",
      "name": "カテゴリ",
      "type": "SINGLE_LINE_TEXT",
    },
    "TXT_ADMIN_CHECKED": {
      "code": "txt_AdminChecked",
      "name": "管理者チェック",
      "type": "SINGLE_LINE_TEXT",
    },
  } as const;

  /**
   * アプリスペース情報
   */
  const APL_SPACE = {
    "SP_PREVIEW": { "type": "SPACER", "code": "sp_preview" },
    "SP_MARKDOWN_AREA": { "type": "SPACER", "code": "sp_markdown_area" },
  };

  const DETAIL_EVENTS = [
    "app.record.detail.show",
    "app.record.print.show",
    "mobile.app.record.detail.show",
  ];

  const CREATE_EDIT_EVENTS = [
    "app.record.create.show",
    "app.record.edit.show",
    "mobile.app.record.create.show",
    "mobile.app.record.edit.show",
  ];

  const SUBMIT_EVENTS = [
    "app.record.create.submit",
    "app.record.edit.submit",
    "mobile.app.record.create.submit",
    "mobile.app.record.edit.submit",
  ];

  /**
   * 生成ボタン情報
   */
  const APL_BTN = {
    PREVIEW_BTN: {
      makeElem: {
        text: "プレビュー",
        type: "submit",
        id: "preview_button",
        className: "kintone-button-dialog-ok",
        visible: true,
        disabled: false,
      },
      outputSpc: APL_SPACE.SP_PREVIEW,
      spcFlag: true,
      fieldType: "button",
    },
  };

  /**
   * 条件付非表示フィールド情報
   */
  const CONDITIONAL_MAIN_AREA = {
    MARK_DOWN: [
      { field: APL_FIELDS.MTXT_MAIN_TEXT, flag: true },
      { field: APL_FIELDS.RT_MAIN_TEXT, flag: false },
    ],
    PREVIEW: [
      { field: APL_FIELDS.MTXT_MAIN_TEXT, flag: false },
      { field: APL_FIELDS.RT_MAIN_TEXT, flag: true },
    ],
    DETAIL: [
      { field: APL_FIELDS.MTXT_MAIN_TEXT, flag: false },
      { field: APL_FIELDS.RT_MAIN_TEXT, flag: false },
      { field: APL_FIELDS.RGB_NOTATION_METHOD, flag: false },
      { field: APL_SPACE.SP_PREVIEW, flag: false },
      { field: APL_FIELDS.CTG_CATEGORY, flag: false },
    ],
  };

  /**
   * チェンジイベント
   */
  const APL_CHG_FIELDS = {
    EVENTS_RGB_NOTATION_METHOD: [
      "app.record.create.change." + APL_FIELDS.RGB_NOTATION_METHOD.code,
      "app.record.edit.change." + APL_FIELDS.RGB_NOTATION_METHOD.code,
      "mobile.app.record.create.change." + APL_FIELDS.RGB_NOTATION_METHOD.code,
      "mobile.app.record.edit.change." + APL_FIELDS.RGB_NOTATION_METHOD.code,
    ],
  };

  /**
   * 非活性フィールド情報
   */
  const DISABLED_FIELDS = [
    /* システム情報 */
    APL_FIELDS.OS_AFFILIATED_DEP,

    /* 非表示フィールド */
    APL_FIELDS.NM_BROWSABLE_USER_NOTICE,
    APL_FIELDS.OS_BROWSABLE_ORG_NOTICE,
    APL_FIELDS.GS_BROWSABLE_GRU_NOTICE,
    APL_FIELDS.TXT_CATEGORY,
    APL_FIELDS.TXT_ADMIN_CHECKED,
  ];

  /**
   * 新規編集画面表示時、非表示フィールド
   */
  const EDIT_HIDDEN_FIELDS: KintoneTypes.controlConfig[] = [
    { field: APL_FIELDS.GRU_HIDDEN_GROUP, flag: false },
    { field: APL_FIELDS.TXT_CATEGORY, flag: false },
  ];

  /**
   * 詳細画面表示時、非表示フィールド
   */
  const DETAIL_HIDDEN_FIELDS: KintoneTypes.controlConfig[] = [
    { field: APL_FIELDS.GRU_HIDDEN_GROUP, flag: false },
    { field: APL_FIELDS.TXT_LU_CATEGORY, flag: false },
  ];

  /**
   * 条件付で値の転記を行うフィールド
   */
  const APL_CONDITIONAL_COPY_FIELDS: KintoneTypes.MyConfig[] = [
    {
      conditions: {
        keyFields: [
          {
            keyField: APL_FIELDS.RGB_STATUS,
            keyValues: [APL_FIELDS.RGB_STATUS.options?.[1] ?? ""],
          },
        ],
      },
      copyFields: [
        {
          copyDest: APL_FIELDS.NM_BROWSABLE_USER_NOTICE,
          copySource: APL_FIELDS.NM_BROWSABLE_USER,
          setValue: [],
        },
        {
          copyDest: APL_FIELDS.OS_BROWSABLE_ORG_NOTICE,
          copySource: APL_FIELDS.OS_BROWSABLE_ORG,
          setValue: [],
        },
        {
          copyDest: APL_FIELDS.GS_BROWSABLE_GRU_NOTICE,
          copySource: APL_FIELDS.GS_BROWSABLE_GRU,
          setValue: [],
        },
      ],
    },
    {
      conditions: {
        keyFields: [
          {
            keyField: APL_FIELDS.RGB_STATUS,
            keyValues: [
              APL_FIELDS.RGB_STATUS.options?.[0] ?? "",
              APL_FIELDS.RGB_STATUS.options?.[2] ?? "",
            ],
          },
        ],
      },
      copyFields: [
        {
          copyDest: APL_FIELDS.NM_BROWSABLE_USER_NOTICE,
          copySource: {},
          setValue: [],
        },
        {
          copyDest: APL_FIELDS.OS_BROWSABLE_ORG_NOTICE,
          copySource: {},
          setValue: [],
        },
        {
          copyDest: APL_FIELDS.GS_BROWSABLE_GRU_NOTICE,
          copySource: {},
          setValue: [],
        },
      ],
    },
  ];
  const APL_COPY_FIELDS = [
    {
      copyDest: APL_FIELDS.TXT_CATEGORY,
      copySource: APL_FIELDS.CTG_CATEGORY,
      setValue: [],
    },
  ];
  const AUTHORIZED_VISIBLE_FIELDS = [
    {
      checkedFields: [APL_FIELDS.TXT_ADMIN_CHECKED],
      displayFields: [{ field: APL_FIELDS.GRU_HIDDEN_GROUP, flag: true }],
    },
  ];
  const applyDetailStyle = (el: { style: any }) => {
    Object.assign(el.style, {
      maxWidth: "960px",
      minWidth: "393px",
      minHeight: "154px",
      padding: "20px 40px",
    });
  };

  /**
   * 編集画面の作成者以外に適用するスタイル
   */
  const applyEditStyleForNonCreator = (el: { style: any }) => {
    Object.assign(el.style, {
      height: "500px",
      overflow: "scroll",
    });
  };

  return {
    APL_FIELDS,
    DETAIL_EVENTS,
    CREATE_EDIT_EVENTS,
    SUBMIT_EVENTS,
    APL_SPACE,
    APL_BTN,
    CONDITIONAL_MAIN_AREA,
    APL_CHG_FIELDS,
    DISABLED_FIELDS,
    EDIT_HIDDEN_FIELDS,
    DETAIL_HIDDEN_FIELDS,
    APL_CONDITIONAL_COPY_FIELDS,
    APL_COPY_FIELDS,
    AUTHORIZED_VISIBLE_FIELDS,
    applyDetailStyle,
    applyEditStyleForNonCreator,
  };
};
