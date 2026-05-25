import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { challenges as initialChallenges } from '../data/challenges';

const useStore = create(
  persist(
    (set, get) => ({
      // Challenges list (initialized with static ones, persisted in localStorage)
      challenges: initialChallenges,

      // Current user (candidate) for the demo
      candidate: {
        id: 'cand-user',
        name: 'Tú',
        badges: [],
        completedChallenges: [],
      },

      // Active challenge session
      activeChallenge: null,
      challengeStartTime: null,

      // Start a challenge
      startChallenge: (challenge) => set({
        activeChallenge: challenge,
        challengeStartTime: Date.now(),
      }),

      // Submit a challenge with AI evaluation and badge
      submitChallenge: (submission, aiEvaluation, badge) => set((state) => ({
        activeChallenge: null,
        challengeStartTime: null,
        candidate: {
          ...state.candidate,
          badges: [...state.candidate.badges, badge],
          completedChallenges: [
            ...state.candidate.completedChallenges,
            { ...submission, aiEvaluation, badge }
          ],
        },
      })),

      // Clear active challenge (abandon)
      clearActiveChallenge: () => set({
        activeChallenge: null,
        challengeStartTime: null,
      }),

      // Check if a challenge is completed
      isChallengeCompleted: (challengeId) => {
        const state = get();
        return state.candidate.completedChallenges.some(c => c.challengeId === challengeId);
      },

      // Get badge for a specific challenge
      getBadgeForChallenge: (challengeId) => {
        const state = get();
        return state.candidate.badges.find(b => b.challengeId === challengeId);
      },

      // Add a custom challenge (published by employer)
      addChallenge: (challenge) => set((state) => ({
        challenges: [challenge, ...state.challenges]
      })),

      // Employer features
      employerMarkedCandidates: [],
      markCandidateAsInteresting: (submissionId) => set((state) => ({
        employerMarkedCandidates: [...state.employerMarkedCandidates, submissionId],
      })),
      unmarkCandidate: (submissionId) => set((state) => ({
        employerMarkedCandidates: state.employerMarkedCandidates.filter(id => id !== submissionId),
      })),

      // Last submission result (for the success page)
      lastSubmissionResult: null,
      setLastSubmissionResult: (result) => set({ lastSubmissionResult: result }),
    }),
    {
      name: 'cancha-storage',
      partialize: (state) => ({
        candidate: state.candidate,
        employerMarkedCandidates: state.employerMarkedCandidates,
        challenges: state.challenges,
      }),
    }
  )
);

export default useStore;
