import CommonTypes "common";

module {
  public type QuizAnswer = {
    questionId : Text;
    answer : Text;
  };

  public type QuizResult = {
    id : CommonTypes.QuizId;
    userId : CommonTypes.UserId;
    answers : [QuizAnswer];
    recommendedProductIds : [CommonTypes.ProductId];
    createdAt : CommonTypes.Timestamp;
  };

  public type QuizAnswerInput = {
    questionId : Text;
    answer : Text;
  };
};
