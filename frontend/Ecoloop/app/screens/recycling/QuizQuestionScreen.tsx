import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import { Button, ProgressBar, Text, useTheme } from "@ui-kitten/components";
import { useNavigation, useRoute } from "@react-navigation/native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import config from "../../../config";

const useProgress = (start) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 2500; // Adjust as necessary
    const intervalTime = 50;
    const increment = intervalTime / duration;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const nextProgress = prev + increment;
        if (nextProgress >= 1) {
          clearInterval(interval);
          return 1;
        }
        return nextProgress;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [start]);

  return progress;
};

const QuizQuestionScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const { data } = route.params || {};

  const [questionData, setQuestionData] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedbackSplash, setFeedbackSplash] = useState(null);
  const [timerExpired, setTimerExpired] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false); // New state variable

  const progress = useProgress(!!feedbackSplash || timerExpired);

  const [seconds, setSeconds] = useState(300); // 5 min

  useEffect(() => {
    if (seconds > 0) {
      const intervalId = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    } else {
      setTimerExpired(true);
    }
  }, [seconds]);

  // Format seconds to mm:ss
  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60);
    const remainingSeconds = sec % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const HomeIcon = () => (
    <FontAwesomeIcon icon={faClose} size={32} color={theme["background-basic-color-1"]} />
  );

  const fetchQuestion = async () => {
    try {
      const response = await fetch(config.API_ENDPOINT + "/quiz/random");
      const data = await response.json();
      setQuestionData(data);
    } catch (error) {
      console.error("Error fetching question data:", error);
    }
  };

  const submitAnswer = async (index) => {
    try {
      const response = await fetch(
        `${config.API_ENDPOINT}/user/67250887c2e60728c955dbcb/respond-quiz?token=${data.token}&question=${questionData.id}&answer=${index}`
      );
      return await response.json();
    } catch (error) {
      console.error("Error submitting answer:", error);
      return null;
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  const handleAnswerSelection = async (index) => {
    if (hasNavigated) return; // Prevent multiple navigations

    setSelectedAnswer(index);
    const result = await submitAnswer(index);
    if (result && result.wasCorrect) {
      setFeedbackSplash("correct");
    } else {
      setFeedbackSplash("incorrect");
    }

    setHasNavigated(true); // Mark navigation as in-progress

    setTimeout(() => {
      if (result && result.wasCorrect) {
        navigation.navigate("SuccessQuizScreen", { result });
      } else {
        navigation.reset({ index: 0, routes: [{ name: "RecyclingHomeScreen" }] });
      }
    }, 3000);
  };

  // Fallback action when timer expires
  useEffect(() => {
    if (timerExpired && !hasNavigated) {
      setHasNavigated(true); // Mark navigation as in-progress

      setTimeout(() => {
        navigation.reset({ index: 0, routes: [{ name: "RecyclingHomeScreen" }] });
      }, 3000);
    }
  }, [timerExpired, hasNavigated]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme["background-basic-color-1"] }]}>
      <View style={{ alignItems: "center", paddingVertical: 10 }}>
        <Text status="primary" category="h1">Quiz</Text>
      </View>

      {!feedbackSplash && (
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>Tempo restante: {formatTime(seconds)}</Text>
        </View>
      )}

      {(feedbackSplash || timerExpired) && <ProgressBar progress={progress} />}

      {timerExpired && (
        <View style={styles.feedbackSplash}>
          <Text category="h4" status="danger">Acabou o tempo!</Text>
        </View>
      )}

      {feedbackSplash === "correct" && (
        <View style={styles.feedbackSplash}>
          <Text category="h4" status="success">Parabéns! Resposta correta!</Text>
        </View>
      )}

      {feedbackSplash === "incorrect" && questionData && !timerExpired && (
        <View style={styles.feedbackSplash}>
          <Text category="h4" status="danger">Resposta incorreta</Text>
          <Text category="h6" style={styles.correctAnswerText}>
            A resposta correta é:{"\n"}
            {questionData.answerOptions[questionData.correctAnswer].answerStr}
          </Text>
        </View>
      )}

      {!feedbackSplash && questionData ? !timerExpired && (
        <View style={styles.questionContainer}>
          <Text status="info" category="h6" style={styles.questionText}>
            {questionData.question}
          </Text>
          {questionData.answerOptions.map((option, index) => (
            <Button
              key={index}
              style={styles.answerButton}
              onPress={() => handleAnswerSelection(index)}
              appearance={selectedAnswer === index ? "filled" : "outline"}
            >
              {option.answerStr}
            </Button>
          ))}
        </View>
      ) : (
        !feedbackSplash && (
          <Text category="h5" style={styles.loadingText}>A carregar pergunta...</Text>
        )
      )}

      {!feedbackSplash && !timerExpired && (
        <View style={styles.homeButtonContainer}>
          <Button
            onPress={() =>
              navigation.reset({ index: 0, routes: [{ name: "RecyclingHomeScreen" }] })
            }
            status="danger"
            accessoryLeft={HomeIcon}
          >
            Não quero responder
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 50,
  },
  timerContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  timerText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  questionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  questionText: {
    marginBottom: 80,
    textAlign: "center",
    paddingHorizontal: 30,
  },
  answerButton: {
    marginVertical: 10,
    width: "80%",
  },
  feedbackSplash: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFFAA",
    padding: 20,
    borderRadius: 10,
  },
  correctAnswerText: {
    marginTop: 10,
    textAlign: "center",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 20,
  },
  homeButtonContainer: {
    marginBottom: 35,
    alignItems: "center",
  },
});

export default QuizQuestionScreen;