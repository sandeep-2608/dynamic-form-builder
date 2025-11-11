import mongoose from "mongoose";

const SubmissionSchema = new mongoose.Schema({
  formId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Form",
    required: true,
  },
  answers: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    required: true,
  },
  submittedAt: { type: Date, default: Date.now },
  ipAddress: String,
});

// Index for faster submissions lookup
SubmissionSchema.index({ formId: 1, submittedAt: -1 });

export default mongoose.model("Submission", SubmissionSchema);
