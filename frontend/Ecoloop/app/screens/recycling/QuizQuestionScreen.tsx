import React, {useEffect, useState} from "react";
import {View, SafeAreaView, StyleSheet} from "react-native";
import {Text, Button, useTheme} from "@ui-kitten/components";
import {useNavigation} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";
import config from "../../../config";

const QuizQuestionScreen = () => {
    const navigation = useNavigation();
    const theme = useTheme();

    const [questionData, setQuestionData] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [feedbackSplash, setFeedbackSplash] = useState(null);

    const HomeIcon = () => (
      <FontAwesomeIcon
        icon={faClose}
        size={32}
        color={theme["background-basic-color-1"]}
      />
    );

    // Fetch question data
    const fetchQuestion = async () => {
      try {
        const response = await fetch(config.API_ENDPOINT);
        const data = await response.json();
        setQuestionData(data);
      } catch (error) {
        console.error("Error fetching question data:", error);
      }
    };

    useEffect(() => {
      fetchQuestion();
    }, []);

    const handleAnswerSelection = (index) => {
      setSelectedAnswer(index);
      if (index === questionData.correctAnswer) {
        setFeedbackSplash("correct");
      } else {
        setFeedbackSplash("incorrect");
      }
      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{name: feedbackSplash === "correct" ? "SuccessQuizScreen" : "SuccessQuizScreen"}],
        })
      }, 3000);
    };

    return (
      <SafeAreaView
        style={[
          styles.container,
          {backgroundColor: theme["background-basic-color-1"]},
        ]}
      >
        <View style={{alignItems: "center", paddingVertical: 10}}>
          <Text status="primary" category="h1">
            Quiz
          </Text>
        </View>

        {feedbackSplash === "correct" && (
          <View style={styles.feedbackSplash}>
            <Text category="h4" status="success">
              Parabéns! Resposta correta!
            </Text>
          </View>
        )}

        {feedbackSplash === "incorrect" && (
          <View style={styles.feedbackSplash}>
            <Text category="h4" status="danger">
              Resposta incorreta
            </Text>
            <Text category="h6" style={styles.correctAnswerText}>
              A resposta correta é:{" \n"}
              {questionData.answerOptions[questionData.correctAnswer].answerStr}
            </Text>
          </View>
        )}

        {!feedbackSplash && questionData ? (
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
            <Text category="h5" style={styles.loadingText}>
              A carregar pergunta...
            </Text>
          )
        )}

        {!feedbackSplash && (
          <View style={styles.homeButtonContainer}>
            <Button onPress={() => navigation.reset({
              index: 0,
              routes: [{name: "SuccessQuizScreen"}],
            })} status="danger" accessoryLeft={HomeIcon}>
              Não quero responder
            </Button>
          </View>
        )}
      </SafeAreaView>
    )
      ;
  }
;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 50,
  },
  questionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  questionText: {
    marginBottom: 80,
    textAlign: "center",
  },
  answerButton: {
    marginVertical: 10,
    width: "90%",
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