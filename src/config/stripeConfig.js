import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51SoScXDXdO07yb1PCuXS1pHK5TgR66lbJNdTZnWM3EdRZW4cWUWt98Uvlob2jpogxa9dlRGM6XK4Va96TzbOne4100O6LueCmU");

export default stripePromise;