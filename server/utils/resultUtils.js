export const generateResult = () => {

    const number = Math.floor(Math.random() * 10);

    return {
        number,
        bigSmall: number >= 5 ? "Big" : "Small",
    };

};