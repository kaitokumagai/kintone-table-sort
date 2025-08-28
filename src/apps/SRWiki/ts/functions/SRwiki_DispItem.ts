export const DispItems = () => {
  /**
   * フィールドの表示制御をおこなう
   * @param {Array} checkedFields フィールドコードの配列
   */
  const hiddenControl = (checkedFields: KintoneTypes.controlConfig[]) => {
    try {
      for (const checkedField of checkedFields) {
        const displayFlag = checkedField.flag ? "" : "none";
        // 現在の画面がPC版かモバイル版か判定
        if (kintone.app.getId()) {
          // PC版のフィールド表示制御
          checkedField.field.type === "SPACER"
            ? (() => {
                const el = kintone.app.record.getSpaceElement(
                  checkedField.field.code
                );
                if (el?.parentElement)
                  el.parentElement.style.display = displayFlag;
              })()
            : kintone.app.record.setFieldShown(
                checkedField.field.code,
                checkedField.flag
              );
        } else {
          // モバイル版のフィールド表示制御
          checkedField.field.type === "SPACER"
            ? (() => {
                const el = kintone.mobile.app.record.getSpaceElement(
                  checkedField.field.code
                );
                if (el?.parentElement)
                  el.parentElement.style.display = displayFlag;
              })()
            : kintone.app.record.setFieldShown(
                checkedField.field.code,
                checkedField.flag
              );
        }
      }
      return true;
    } catch (error: unknown) {
      console.log(error);
      return error;
    }
  };
  /**
   * フィールドの編集制御をおこなう
   * @param {Object} _event kintoneのイベント情報
   * @param {Array} fields フィールドコードの配列
   */
  const disabledControl = (_event: { record: any }, fields: any, flag: any) => {
    const record = _event.record;
    for (const field of fields) {
      if (record[field.code]) {
        record[field.code].disabled = flag;
      }
    }
    return _event;
  };

  /**
   * 権限の有無によって表示制御を行う
   * @param {object} _event kintoneのイベントオブジェクト
   * @param {Array} authorizedFields
   * @returns kintoneのイベントオブジェクト
   */
  const hiddenAuthorizedControl = async (
    _event: {
      record: KintoneTypes.Quote;
      type: string | string[];
    },
    authFields: KintoneTypes.authorizedControl[]
  ) => {
    const auth: KintoneTypes.permission =
      await kintone.app.record.getFieldPermissions();
    for (const authField of authFields) {
      let authFlag = true;
      for (const checkedField of authField.checkedFields) {
        if (!auth[checkedField.code].readField) authFlag = false;
      }
      if (authFlag) hiddenControl(authField.displayFields);
    }
    return _event;
  };
  return {
    hiddenControl,
    disabledControl,
    hiddenAuthorizedControl,
  };
};
