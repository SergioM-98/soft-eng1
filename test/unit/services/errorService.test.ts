import { createAppError } from "@services/errorService";
import { createErrorDTO } from "@services/mapperService";

jest.mock("@services/mapperService");
jest.mock("@services/loggingService");

describe("errorService unit test", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("uses the provided error message", () => {
    (createErrorDTO as jest.Mock).mockReturnValue({
      status: 500,
      message: "Custom error",
      name: "InternalServerError"
    });

    const fakeError = { message: "Custom error" };
    const result = createAppError(fakeError);

    expect(createErrorDTO).toHaveBeenCalledWith(
      500,
      "Custom error",
      "InternalServerError"
    );
    expect(result.message).toBe("Custom error");
  });

  it("uses the default message if err.message is undefined", () => {
    (createErrorDTO as jest.Mock).mockReturnValue({
      status: 500,
      message: "Internal Server Error",
      name: "InternalServerError"
    });

    const fakeError = {};
    const result = createAppError(fakeError);

    expect(createErrorDTO).toHaveBeenCalledWith(
      500,
      "Internal Server Error",
      "InternalServerError"
    );
    expect(result.message).toBe("Internal Server Error");
  });
});