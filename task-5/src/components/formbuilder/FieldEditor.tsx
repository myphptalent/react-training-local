import type { FormField, FieldType } from "../../types";

interface Props {
  field: FormField;
  updateField: (id: number, updatedField: FormField) => void;
  deleteField: (id: number) => void;
  FIELD_TYPES: FieldType[];
}

function FieldEditor({
  field,
  updateField,
  deleteField,
  FIELD_TYPES,
}: Props) {
  return (
    <div className="border p-3 mb-3 rounded">
      
      <input
        type="text"
        value={field.label}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          updateField(field.id, { ...field, label: e.target.value })
        }
        className="border p-1 w-full mb-2"
      />

      <select
        value={field.type}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          updateField(field.id, {
            ...field,
            type: e.target.value as FieldType,
          })
        }
        className="border p-1 w-full mb-2"
      >
        {FIELD_TYPES.map(type => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2 mb-2">
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            updateField(field.id, {
              ...field,
              required: e.target.checked,
            })
          }
        />
        Required
      </label>

      <button
        onClick={() => deleteField(field.id)}
        className="text-red-500 text-sm"
      >
        Delete
      </button>
    </div>
  );
}

export default FieldEditor;