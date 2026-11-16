const userService = require("../modules/users/user.service");

async function testUserService() {
  try {
    const user = await userService.getUserByEmail("test@example.com");

    console.log("Service working successfully");
    console.log("User:", user);
  } catch (error) {
    console.error("Service test failed:", error);
  }
}

testUserService();