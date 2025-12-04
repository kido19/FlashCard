import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  // ---- Default built-in questions ----
  const defaultQuestions = [
    { question: "What is React Native?", answer: "A framework for building native apps using React." },
    { question: "Who maintains React Native?", answer: "It’s maintained by Meta (Facebook) and the community." },
    { question: "What is JSX?", answer: "JSX is a syntax extension that lets you write HTML-like code in JavaScript." },
    { question: "What is my name ", answer:"Kidist"}
  ];
                                         
  // ---- State variables ----
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);      // To block UI until data is ready
  const [isEditing, setIsEditing] = useState(false);
  const [questionText, setQuestionText] = useState('');
  const [answerText, setAnswerText] = useState('');

  // ---- Load questions from storage or use defaults ----
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const saved = await AsyncStorage.getItem('qaList');

        // If we have saved data AND it’s not empty
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setQuestions(parsed);
          } else {
            // If empty, fall back to defaults
            setQuestions(defaultQuestions);
            await AsyncStorage.setItem('qaList', JSON.stringify(defaultQuestions));
          }
        } else {
          // No saved data at all → use defaults
          setQuestions(defaultQuestions);
          await AsyncStorage.setItem('qaList', JSON.stringify(defaultQuestions));
        }
      } catch (err) {
        console.error("Failed to load questions:", err);
        setQuestions(defaultQuestions); // Fallback if there’s an error
      } finally {
        setLoading(false); // Finish loading
      }
    };

    loadQuestions();
  }, []);

  // ---- Save questions to storage whenever they change ----
  useEffect(() => {
    if (!loading) {
      const saveQuestions = async () => {
        try {
          await AsyncStorage.setItem('qaList', JSON.stringify(questions));
        } catch (err) {
          console.error("Failed to save questions:", err);
        }
      };
      saveQuestions();
    }
  }, [questions, loading]);

  // ---- Add a new question ----
  const handleAddNew = () => {
    setIsEditing(true);
    setQuestionText('');
    setAnswerText('');
  };

  // ---- Edit the current question ----
  const handleEdit = () => {
    setIsEditing(true);
    setQuestionText(questions[currentIndex].question);
    setAnswerText(questions[currentIndex].answer);
  };

  // ---- Save after Add or Edit ----
  const handleSave = () => {
    if (!questionText.trim() || !answerText.trim()) {
      Alert.alert("Error", "Please fill both question and answer");
      return;
    }

    let updated = [...questions];

    // If editing → update existing card
    if (isEditing && currentIndex < updated.length) {
      updated[currentIndex] = { question: questionText, answer: answerText };
    } else {
      // Adding a new card
      updated.push({ question: questionText, answer: answerText });
      setCurrentIndex(updated.length - 1);
    }

    setQuestions(updated);
    setIsEditing(false);
    setQuestionText('');
    setAnswerText('');
  };

  // ---- Delete the current question ----
  const handleDelete = () => {
    if (questions.length === 0) return;
    const updated = questions.filter((_, idx) => idx !== currentIndex);
    setQuestions(updated);

    // Adjust current index
    if (updated.length === 0) {
      setCurrentIndex(0);
    } else if (currentIndex >= updated.length) {
      setCurrentIndex(updated.length - 1);
    }
  };

  // ---- Navigate between cards ----
  const handlePrev = () => { 
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };
  const handleNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
  };

  // ---- Show loading screen until data is ready ----
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Loading questions...</Text>
      </View>
    );
  }

  // ---- Main UI ----
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Q&A Cards</Text>

      {isEditing ? (
        // ---------- Add/Edit Mode ----------
        <View style={styles.card}>
          <Text style={styles.label}>Question:</Text>
          <TextInput
            style={styles.input}
            value={questionText}
            onChangeText={setQuestionText}
            placeholder="Enter question"
          />
          <Text style={styles.label}>Answer:</Text>
          <TextInput
            style={styles.input}
            value={answerText}
            onChangeText={setAnswerText}
            placeholder="Enter answer"
          />
          <Button title="Save" onPress={handleSave} />
          <Button title="Cancel" color="gray" onPress={() => setIsEditing(false)} />
        </View>
      ) : (
        // ---------- Card Display Mode ----------
        <>
          {questions.length > 0 ? (
            <View style={styles.card}>
              <Text style={styles.qText}>{questions[currentIndex].question}</Text>
              <Text style={styles.aText}>{questions[currentIndex].answer}</Text>

              <View style={styles.btnRow}>
                <Button title="Previous" onPress={handlePrev} disabled={currentIndex === 0} />
                <Button title="Edit" onPress={handleEdit} />
                <Button title="Delete" color="red" onPress={handleDelete} />
                <Button title="Next" onPress={handleNext} disabled={currentIndex === questions.length - 1} />
              </View>
            </View>
          ) : (
            <Text style={styles.empty}>No questions available.</Text>
          )}

          <View style={{ marginTop: 20 }}>
            <Button title="Add New Question" onPress={handleAddNew} />
          </View>
        </>
      )}
    </View>
  );
}

// ---- Styles ----
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, elevation: 3 },
  qText: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  aText: { fontSize: 16, marginBottom: 20 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 5, marginBottom: 10 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 5 },
  empty: { textAlign: 'center', marginTop: 20, fontSize: 16, color: 'gray' },
});
