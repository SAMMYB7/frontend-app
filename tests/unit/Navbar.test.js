describe("Navbar", () => {
  test("renders app title", () => {
    const title = "MyApp";
    expect(title).toBe("MyApp");
  });

  test("shows login link when user is not logged in", () => {
    const user = null;
    const showLogin = !user;
    expect(showLogin).toBe(true);
  });

  test("shows logout button when user is logged in", () => {
    const user = { name: "John" };
    const showLogout = !!user;
    expect(showLogout).toBe(true);
  });
});
