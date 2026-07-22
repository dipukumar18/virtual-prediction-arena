export const getCurrentRoundNumber = () => {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    const datePart = `${year}${month}${day}`;

    // Midnight se kitne minutes ho chuke
    const minutes =
        now.getHours() * 60 + now.getMinutes() + 1;

    const sequence = String(minutes).padStart(4, "0");

    return Number(`${datePart}${sequence}`);

};

export const getRoundTimes = (duration = 60) => {

    const startTime = new Date();

    const endTime = new Date(startTime.getTime() + duration * 1000);

    return {
        startTime,
        endTime,
    };

};