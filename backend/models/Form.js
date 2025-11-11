import mongoose from "mongoose";

const FieldSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    label: { type: String, required: true },
    type: {
      type: String,
      enum: [
        "text",
        "textarea",
        "number",
        "email",
        "date",
        "checkbox",
        "radio",
        "select",
      ],
      required: true,
    },
    required: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    options: [{ label: String, value: String }],
    validation: {
      min: Number,
      max: Number,
      regex: String,
    },
  },
  { _id: true }
);

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  fields: [FieldSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

FormSchema.index({ createdAt: -1 });

export default mongoose.model("Form", FormSchema);
