import GameRound from "../models/GameRound.js";
import GameSetting from "../models/GameSetting.js";
import { createNewRound } from "../utils/roundUtils.js";
import { generateResult } from "../utils/resultUtils.js";
import { settleRound } from "./betSettlement.js";
import { getIO } from "../socket.js";

let gameInterval = null;
let isProcessing = false;

export const startGameEngine = async () => {

  if (gameInterval) return;

  console.log("Game Engine Started 🚀");

  let currentRound = await GameRound.findOne({
    status: {
      $in: ["running", "waiting_manual"],
    },
  });

  console.log("Startup Current Round =>", currentRound);

  if (!currentRound) {

    console.log("No Active Round Found. Creating...");

    currentRound = await createNewRound();

    console.log("Created =>", currentRound);

    console.log(`Round ${currentRound.roundId} Started 🚀`);

  }

  gameInterval = setInterval(async () => {

    if (isProcessing) return;

    isProcessing = true;

    try {

      currentRound = await GameRound.findOne({
        status: {
          $in: ["running", "waiting_manual"],
        },
      });

      if (!currentRound) {

        currentRound = await createNewRound();

        getIO().emit("newRound", {
          roundId: currentRound.roundId,
          endTime: currentRound.endTime,
        });

        console.log(`Round ${currentRound.roundId} Started 🚀`);

        return;

      }

      const now = new Date();

      const remainingSeconds = Math.floor(
        (new Date(currentRound.endTime) - now) / 1000
      );

      const settings = await GameSetting.findOne();
      const scheduled = currentRound.scheduledManualResult;

      // Saved admin results wait until the normal round end. In manual mode,
      // an unsaved result falls back to random in the final four seconds so the game never freezes.
      if (remainingSeconds > 0) {
        const hasScheduledResult = Number.isInteger(scheduled?.number) && ["Big", "Small"].includes(scheduled.bigSmall);
        const manualFallbackDue = settings?.autoMode === false && remainingSeconds <= 4;
        if (hasScheduledResult || !manualFallbackDue) return;
      }

      if (Number.isInteger(scheduled?.number) && ["Big", "Small"].includes(scheduled.bigSmall)) {
        currentRound.result = scheduled.number;
        currentRound.bigSmall = scheduled.bigSmall;
        currentRound.status = "completed";
        currentRound.resultDeclaredAt = new Date();
        await currentRound.save();
        getIO().emit("resultDeclared", { roundId: currentRound.roundId, number: currentRound.result, bigSmall: currentRound.bigSmall, source: "scheduled_manual" });
        if (!currentRound.isSettled) {
          await settleRound(currentRound);
          currentRound.isSettled = true;
          await currentRound.save();
        }
        currentRound = await createNewRound();
        getIO().emit("newRound", { roundId: currentRound.roundId, endTime: currentRound.endTime });
        return;
      }

      // Generate Result
      const result = generateResult();

      currentRound.result = result.number;
      currentRound.bigSmall = result.bigSmall;
      currentRound.status = "completed";
      currentRound.resultDeclaredAt = new Date();

      await currentRound.save();

      // Emit Result To All Clients
      getIO().emit("resultDeclared", {
        roundId: currentRound.roundId,
        number: currentRound.result,
        bigSmall: currentRound.bigSmall,
      });

      // Settlement
      if (!currentRound.isSettled) {

        await settleRound(currentRound);

        currentRound.isSettled = true;

        await currentRound.save();

      }

      console.log(
        `Round ${currentRound.roundId} Finished | Result : ${result.number}`
      );

      // Create New Round
      currentRound = await createNewRound();

      // Emit New Round
      getIO().emit("newRound", {
        roundId: currentRound.roundId,
        endTime: currentRound.endTime,
      });

      console.log(`Round ${currentRound.roundId} Started 🚀`);

    } catch (error) {

      console.log("Game Engine Error :", error);

    } finally {

      isProcessing = false;

    }

  }, 1000);

};
