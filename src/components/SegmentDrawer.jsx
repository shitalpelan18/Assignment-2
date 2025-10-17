import  { useState } from "react";
import { X, Minus } from "lucide-react";

const schemaOptions = [
  { label: "First Name", value: "first_name", color: "bg-green-500" }, // User Trait
  { label: "Last Name", value: "last_name", color: "bg-green-500" },
  { label: "Gender", value: "gender", color: "bg-green-500" },
  { label: "Age", value: "age", color: "bg-green-500" },
  { label: "Account Name", value: "account_name", color: "bg-pink-500" }, // Group Trait
  { label: "City", value: "city", color: "bg-pink-500" },
  { label: "State", value: "state", color: "bg-pink-500" },
];

const SegmentDrawer = ({ isOpen, onClose }) => {
  const [segmentName, setSegmentName] = useState("");
  const [schemas, setSchemas] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");

  const availableOptions = schemaOptions.filter(
    (opt) => !schemas.some((s) => s.value === opt.value)
  );

  const addSchema = () => {
    if (selectedOption) {
      const selectedSchema = schemaOptions.find((s) => s.value === selectedOption);
      setSchemas([...schemas, selectedSchema]);
      setSelectedOption("");
    }
  };

  const removeSchema = (index) => {
    const updated = schemas.filter((_, i) => i !== index);
    setSchemas(updated);
  };

  const handleSave = () => {
    const payload = {
      segment_name: segmentName,
      schema: schemas.map((s) => ({ [s.value]: s.label })),
    };
    console.log("Data sent to server:", payload);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 flex justify-end bg-black bg-opacity-30 transition-opacity duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div
        className={`bg-white w-full sm:w-1/3 h-full shadow-xl transform transition-transform duration-500 border-l border-gray-200 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="bg-teal-700 text-white flex items-center justify-between px-6 py-4">
          <h2 className="text-lg font-semibold">Saving Segment</h2>
          <button onClick={onClose}>
            <X size={22} className="text-white hover:text-gray-200" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-[calc(100%-120px)]">
          {/* Segment Name Input */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Enter the Name of the Segment
            </label>
            <input
              type="text"
              placeholder="Name of the segment"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
            />
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-6">
            To save your segment, you need to add the schemas to build the query.
          </p>

          {/* Legend */}
          <div className="flex gap-6 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span>User Traits</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-pink-500"></span>
              <span>Group Traits</span>
            </div>
          </div>

          {/* Added Schemas */}
          <div className="space-y-3 mb-5 border border-blue-200 rounded-md p-3 bg-blue-50">
            {schemas.map((schema, index) => (
              <div
                key={index}
                className="flex items-center justify-between border border-gray-300 bg-white rounded-md px-3 py-2"
              >
                <div className="flex items-center gap-2 w-full">
                  <span className={`w-3 h-3 rounded-full ${schema.color}`}></span>
                  <select
                    value={schema.value}
                    onChange={(e) => {
                      const updatedSchemas = [...schemas];
                      const selected = schemaOptions.find(
                        (s) => s.value === e.target.value
                      );
                      updatedSchemas[index] = selected;
                      setSchemas(updatedSchemas);
                    }}
                    className="flex-1 border-none outline-none bg-transparent"
                  >
                    {schemaOptions.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={schemas.some(
                          (s) => s.value === opt.value && s.value !== schema.value
                        )}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button onClick={() => removeSchema(index)}>
                  <Minus size={18} className="text-gray-500 hover:text-red-500" />
                </button>
              </div>
            ))}

            {/* Schema dropdown */}
            <div className="flex items-center justify-between border border-gray-300 bg-white rounded-md px-3 py-2">
              <div className="flex items-center gap-2 w-full">
                <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                <select
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="flex-1 border-none outline-none bg-transparent"
                >
                  <option value="">Add schema to segment</option>
                  {availableOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={addSchema}
              className="text-teal-600 font-medium text-sm mt-2 hover:underline"
            >
              + Add new schema
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={handleSave}
            className="bg-teal-600 text-white px-4 py-2 rounded-md hover:bg-teal-700"
          >
            Save the Segment
          </button>
          <button
            onClick={onClose}
            className="bg-white border border-pink-400 text-pink-500 px-4 py-2 rounded-md hover:bg-pink-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SegmentDrawer;
