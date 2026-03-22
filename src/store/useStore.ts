import { create } from "zustand";
import { generateTasks } from "../data/generateTasks";
import type { Task } from "../data/generateTasks";

type State = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
};

export const useStore = create<State>((set) => ({
  tasks: generateTasks(500),
  setTasks: (tasks) => set({ tasks }),
}));