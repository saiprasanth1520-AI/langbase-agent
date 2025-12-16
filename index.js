// Import required modules
const dotenv = require("dotenv");
const readline = require("readline");

dotenv.config(); // Load environment variables

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Function to get user input
const getUserInput = (question) => {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
      rl.close();
    });
  });
};

// Your Langbase agent function
async function main(userInput) {
  try {
    console.log("\n=== API Communication Details ===");
    console.log(
      "API Key:",
      process.env.LANGBASE_API_KEY ? "API key is set" : "API key is not set"
    );
    console.log("API Key length:", process.env.LANGBASE_API_KEY?.length);

    const api = `https://api.langbase.com/saiprasanth152082666/event-planner`;
    console.log("\nAPI Endpoint:", api);

    const requestBody = {
      input: userInput,
    };
    console.log("\nRequest Body:", JSON.stringify(requestBody, null, 2));

    console.log("\nSending request to backend...");
    const startTime = Date.now();

    const response = await fetch(api, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.LANGBASE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const endTime = Date.now();
    console.log(`\nRequest completed in ${endTime - startTime}ms`);
    console.log("Response status:", response.status);
    console.log("Response status text:", response.statusText);

    if (!response.ok) {
      console.log("\n=== Error Details ===");
      const errorText = await response.text();
      console.error("Error details:", errorText);
      throw new Error(`Error: ${response.statusText} - ${errorText}`);
    }

    console.log("\n=== Response Details ===");
    const agentResponse = await response.json();
    const headers = {};
    response.headers.forEach((value, key) => {
      headers[key] = value;
    });
    console.log("Response headers:", headers);
    console.log("\nAgent response:");
    console.log(JSON.stringify(agentResponse, null, 2));
  } catch (error) {
    console.error("\n=== Error Occurred ===");
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    throw error;
  }
}

// Main execution
async function run() {
  try {
    console.log("Welcome to the Event Planner AI Agent!");
    const userInput = await getUserInput(
      "\nPlease enter your event planning request: "
    );
    console.log("\nProcessing your request...");
    await main(userInput);
  } catch (error) {
    console.error("\nAn error occurred:", error);
  }
}

// Start the program
run().catch((error) => {
  console.error("Final error:", error);
  console.error("Final error stack:", error.stack);
});
