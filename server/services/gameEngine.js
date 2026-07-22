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

      if (currentRound.status === "waiting_manual") {
        return;
      }

      const now = new Date();

      const remainingSeconds = Math.floor(
        (new Date(currentRound.endTime) - now) / 1000
      );

      if (remainingSeconds > 0) {
        return;
      }

      const settings = await GameSetting.findOne();

      if (settings && settings.autoMode === false) {

        currentRound.status = "waiting_manual";

        await currentRound.save();

        console.log(
          `Round ${currentRound.roundId} Waiting For Manual Result`
        );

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