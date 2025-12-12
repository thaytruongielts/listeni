export const CORRECT_ANSWERS: Record<string, string> = {
  "1": "sustainable",
  "2": "sales",
  "3": "energy",
  "4": "insects",
  "5": "potatoes",
  "6": "10%",
  "7": "grass",
  "8": "A",
  "9": "C",
  "10": "A"
};

export const TOTAL_QUESTIONS = 10;

// Simple mapping approximation for IELTS Listening Band Scores based on raw score / 40
export const getBandScore = (rawScore: number): number => {
  const score = Math.round(rawScore);
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 32) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 26) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 18) return 5.5;
  if (score >= 16) return 5.0;
  if (score >= 13) return 4.5;
  if (score >= 10) return 4.0;
  if (score >= 8) return 3.5;
  if (score >= 6) return 3.0;
  if (score >= 4) return 2.5;
  return 0; // Below 4
};
