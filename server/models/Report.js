import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema({
  transcript: {
    type: String,
    required: true,
  },
  rubric_score: {
    score: Number,
    label: String,
    band: String,
    justification: String,
    confidence: Number,
  },
  kpi_mapping: {
    lead_generation: Number,
    lead_conversion: Number,
    upselling: Number,
    cross_selling: Number,
    nps: Number,
    pat: Number,
    tat: Number,
    quality: Number,
  },
  gap_analysis: {
    execution: String,
    systems_building: String,
    kpi_impact: String,
    change_management: String,
  },
  follow_up_questions: [String],
  evidence: [
    {
      quote: String,
      signal: String,
      dimension: String,
      interpretation: String,
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('Report', ReportSchema);