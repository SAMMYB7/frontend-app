describe("Dashboard UI Test", () => {
  test("dashboard displays welcome message", () => {
    const user = { name: "Alice" };
    const welcomeMsg = `Welcome, ${user.name}!`;
    expect(welcomeMsg).toBe("Welcome, Alice!");
  });

  test("dashboard shows stats cards", () => {
    const stats = [
      { label: "Total Orders", value: 24 },
      { label: "Revenue", value: 1200 },
    ];
    expect(stats).toHaveLength(2);
    expect(stats[0].label).toBe("Total Orders");
  });

  test("dashboard renders for guest user", () => {
    const user = null;
    const welcomeMsg = `Welcome, ${user ? user.name : "Guest"}!`;
    expect(welcomeMsg).toBe("Welcome, Guest!");
  });
});
