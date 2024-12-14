import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getHistoryTrainingResults, getAssessmentScores } from '../../utils/getLatestUserScores';

export const fetchAssessmentScores = createAsyncThunk(
  'training/fetchAssessmentScores',
  async (param) => {
      const response = await getAssessmentScores(param);
    console.log(response);
    return response;
  }
);

export const fetchTrainingData = createAsyncThunk(
  'training/fetchTrainingData',
  async () => {
    const response = await getHistoryTrainingResults();
    return response;
  }
);

const trainingSlice = createSlice({
  name: 'training',
  initialState: {
    data: null,
    assessmentScores: null,
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrainingData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTrainingData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchTrainingData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchAssessmentScores.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
        .addCase(fetchAssessmentScores.fulfilled, (state, action) => {
        state.isLoading = false;
        state.assessmentScores = action.payload;
      })
      .addCase(fetchAssessmentScores.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default trainingSlice.reducer; 