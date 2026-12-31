import { formatAgo, formatDate } from "../date";

describe("date", () => {
  it("formatAgo", () => {
    // 현재 시각에 따라 결과가 달라지지 않도록 기준 시각을 고정
    jest.useFakeTimers("modern");
    jest.setSystemTime(new Date("2024-10-01T12:00:00Z"));

    const date = new Date("2023-10-01T12:00:00Z");
    const formatted = formatAgo(date, "ko");
    expect(formatted).toBe("1년 전");

    jest.useRealTimers();
  });

  it("formatDate", () => {
    const date = new Date("2023-10-01T12:00:00Z");
    const formatted = formatDate(date);
    expect(formatted).toBe("2023.10.01");
  });
});
