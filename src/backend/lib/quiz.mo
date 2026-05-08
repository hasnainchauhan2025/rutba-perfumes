import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import QuizTypes "../types/quiz";

module {
  public type QuizId = CommonTypes.QuizId;
  public type QuizResult = QuizTypes.QuizResult;
  public type QuizAnswerInput = QuizTypes.QuizAnswerInput;

  public func submitQuiz(
    quizResults : Map.Map<CommonTypes.UserId, QuizResult>,
    state : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
    userId : CommonTypes.UserId,
    answers : [QuizAnswerInput],
    recommendedProductIds : [CommonTypes.ProductId],
  ) : QuizResult {
    let id = state.nextQuizId;
    state.nextQuizId += 1;
    let result : QuizResult = {
      id;
      userId;
      answers = answers;
      recommendedProductIds;
      createdAt = Time.now();
    };
    quizResults.add(userId, result);
    result;
  };

  public func getUserQuizResult(
    quizResults : Map.Map<CommonTypes.UserId, QuizResult>,
    userId : CommonTypes.UserId,
  ) : ?QuizResult {
    quizResults.get(userId);
  };
};
