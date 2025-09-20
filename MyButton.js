import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, ScrollView, StyleSheet, Keyboard } from 'react-native';

export default function App() {
  const [suwat, setSuwat] = useState('');
  const [mensahe, setMensahe] = useState([]);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const flatListRef = useRef(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', e => {
      setKeyboardHeight(e.endCoordinates.height);
      scrollToBottom();
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    const automaticCommentInterval = setInterval(() => {
      const automaticComments = [
        "Nice post!",
        "Interesting thoughts.",
        "I agree with you!",
        "Keep sharing your ideas.",
        "Thanks for sharing!"
      ];
      const randomIndex = Math.floor(Math.random() * automaticComments.length);
      const autoComment = automaticComments[randomIndex];
      setComments(prevComments => [...prevComments, autoComment]);
      scrollToBottom();
    }, 10000); // Add a new comment every 10 seconds (adjust as needed)

    const automaticReplyInterval = setInterval(() => {
        if (mensahe.length > 0) { // Only reply if there are messages
          const automaticReplies = [
            "Okay",
            "Got it",
            "Understood",
            "Thanks for the message!",
            "Acknowledged"
          ];
          const randomIndex = Math.floor(Math.random() * automaticReplies.length);
          const autoReply = automaticReplies[randomIndex];
          setMensahe(prevMensha => [...prevMensha, autoReply]); // Reply to the messenger. This will use the state and therefore not work.
          scrollToBottom();
        }
    }, 15000); // Add a new reply every 15 seconds (adjust as needed)

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      clearInterval(automaticCommentInterval); // Clear the comment interval on unmount
      clearInterval(automaticReplyInterval)
    };
  }, [mensahe]);

  const scrollToBottom = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  // Add new message
  const handleSendMessage = () => {
    if (suwat.trim()) {
      setMensahe([...mensahe, suwat]);
      setSuwat('');
      scrollToBottom();
    }
  };

  // Add new comment
  const handleAddComment = () => {
    if (comment.trim()) {
      setComments([...comments, comment]);
      setComment('');
      scrollToBottom();
    }
  };

  // Reusable message renderer
  const renderItem = ({ item }) => <Text style={styles.text}>{item}</Text>;

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingBottom: keyboardHeight }]}>
      {/* Messenger Section */}
      <View style={styles.panelContainer}>
        <Text style={styles.header}>Messenger</Text>
        <View style={styles.panel}>
          <FlatList
            ref={flatListRef}
            data={mensahe}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            style={styles.messages}
            onContentSizeChange={() => scrollToBottom()}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Type a message..."
              value={suwat}
              onChangeText={setSuwat}
            />
            <Button title="Send" onPress={handleSendMessage} />
          </View>
        </View>
      </View>

      {/* Comment Section */}
      <View style={styles.panelContainer}>
        <Text style={styles.header}>Comment</Text>
        <View style={styles.panel}>
          <FlatList
            ref={flatListRef}
            data={comments}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            style={styles.messages}
            onContentSizeChange={() => scrollToBottom()}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Add a comment..."
              value={comment}
              onChangeText={setComment}
            />
            <Button title="Post" onPress={handleAddComment} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  panelContainer: {
    marginBottom: 20,
    width: '100%',
  },
  header: {
    fontSize: 24,
    marginBottom: 10,
  },
  panel: {
    width: '100%',
    height: 200,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    justifyContent: 'flex-start',
  },
  messages: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    marginVertical: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
  },
});