import React, { useState } from 'react';

type FieldsCount = {
  input: number;
  textarea: number;
  checkbox: number;
};

type FormValues = {
  inputs: string[];       
  textareas: string[];   
  checkboxes: boolean[];  
};

export default function FormBuilder(): React.JSX.Element {

  const [fieldsCount, setFieldsCount] = useState<FieldsCount>({
    input: 0,
    textarea: 0,
    checkbox: 0,
  });

 
  const [formValues, setFormValues] = useState<FormValues>({
    inputs: [],
    textareas: [],
    checkboxes: [],
  });

  
  const [showForm, setShowForm] = useState(false);

  
  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const valNum = Number(value);

    setFieldsCount((prev) => ({
      ...prev,
      [name]: valNum >= 0 ? valNum : 0,
    }));
  };

  
  const handleBuild = () => {
    setFormValues({
      inputs: Array(fieldsCount.input).fill(''),
      textareas: Array(fieldsCount.textarea).fill(''),
      checkboxes: Array(fieldsCount.checkbox).fill(false),
    });
    setShowForm(true);
  };

  
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    type: 'inputs' | 'textareas' | 'checkboxes',
    index: number
  ) => {
    const value =
      e.target.type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : e.target.value;

    setFormValues((prev) => {
      const updatedArray = [...prev[type]];
      updatedArray[index] = value;
      return {
        ...prev,
        [type]: updatedArray,
      };
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Form Builder Page</h1>

      {/* Ввод количества полей */}
      {(['input', 'textarea', 'checkbox'] as const).map((fieldType) => (
        <div key={fieldType} style={{ marginBottom: 10 }}>
          <label style={{ marginRight: 10 }}>{fieldType}</label>
          <input
            type="number"
            name={fieldType}
            min={0}
            value={fieldsCount[fieldType]}
            onChange={handleCountChange}
            style={{ width: 50 }}
          />
        </div>
      ))}

      <button onClick={handleBuild} style={{ marginBottom: 20 }}>
        Build
      </button>

      {/* Рендер формы если showForm === true */}
      {showForm && (
        <form>
          {/* Рендер input */}
          {formValues.inputs.map((val, i) => (
            <div key={`input-${i}`}>
              <input
                type="text"
                value={val}
                onChange={(e) => handleInputChange(e, 'inputs', i)}
                placeholder={`Input #${i + 1}`}
                style={{ marginBottom: 8 }}
              />
            </div>
          ))}

          {/* Рендер textarea */}
          {formValues.textareas.map((val, i) => (
            <div key={`textarea-${i}`}>
              <textarea
                value={val}
                onChange={(e) => handleInputChange(e, 'textareas', i)}
                placeholder={`Textarea #${i + 1}`}
                style={{ marginBottom: 8, display: 'block', width: 200, height: 60 }}
              />
            </div>
          ))}

          {/* Рендер checkbox */}
          {formValues.checkboxes.map((val, i) => (
            <div key={`checkbox-${i}`}>
              <label>
                <input
                  type="checkbox"
                  checked={val}
                  onChange={(e) => handleInputChange(e, 'checkboxes', i)}
                />
                Checkbox #{i + 1}
              </label>
            </div>
          ))}
        </form>
      )}
    </div>
  );
}