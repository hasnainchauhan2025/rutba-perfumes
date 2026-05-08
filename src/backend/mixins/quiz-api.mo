import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import QuizTypes "../types/quiz";
import QuizLib "../lib/quiz";

mixin (
  accessControlState : AccessControl.AccessControlState,
  quizResults : Map.Map<CommonTypes.UserId, QuizTypes.QuizResult>,
  counters : { var nextProductId : Nat; var nextOrderId : Nat; var nextCouponId : Nat; var nextPopupId : Nat; var nextReviewId : Nat; var nextQuizId : Nat },
) {
  public query ({ caller }) func getMyQuizResult() : async ?QuizTypes.QuizResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    QuizLib.getUserQuizResult(quizResults, caller);
  };

  public shared ({ caller }) func submitQuizAnswers(
    answers : [QuizTypes.QuizAnswerInput],
    recommendedProductIds : [CommonTypes.ProductId],
  ) : async QuizTypes.QuizResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    QuizLib.submitQuiz(quizResults, counters, caller, answers, recommendedProductIds);
  };
};
