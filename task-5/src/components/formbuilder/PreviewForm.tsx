import { useState } from "react";
import type { FormField } from "../../types";

interface Props {
  fields: FormField[];
}

function PreviewForm({ fields }: Props) {
  const [formData, setFormData] = useState<Record<number, string>>({});

  const handleChange = (id: number, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold mb-4">Preview</h2>

      {fields.map(field => (
        <div key={field.id} className="mb-3">
          <label className="block mb-1">
            {field.label} {field.required && "*"}
          </label>

          <input
            type={field.type}
            required={field.required}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange(field.id, e.target.value)
            }
            className="border p-2 w-full"
          />
        </div>
      ))}

      {fields.length > 0 && (
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      )}
    </form>
  );
}

export default PreviewForm;