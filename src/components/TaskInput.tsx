import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { isValidTaskDescription } from '../utils/taskUtils';

interface TaskInputProps {
  onAddTask: (description: string) => void;
}

export default function TaskInput({ onAddTask }: TaskInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!isValidTaskDescription(inputValue)) {
      setError('Task description cannot be empty');
      return;
    }

    onAddTask(inputValue.trim());
    setInputValue('');
    setError(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task description</Text>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={(text) => {
            setInputValue(text);
            if (error) setError(null);
          }}
          placeholder="Enter your task..."
          placeholderTextColor="#ccc"
          multiline={true}
          numberOfLines={3}
          textAlignVertical="top"
          returnKeyType="default"
          blurOnSubmit={false}
        />
        {error && (
          <View style={styles.errorIcon}>
            <Text style={styles.errorIconText}>!</Text>
          </View>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleSubmit}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontFamily: 'Montserrat-SemiBold',
    color: '#000',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
    marginBottom: 8,
    minHeight: 80,
  },
  inputError: {
    borderColor: '#ff3b30',
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Montserrat-Regular',
    color: '#000',
    minHeight: 50,
  },
  errorIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff3b30',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  errorIconText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Montserrat-Bold',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#8B4513',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'Montserrat-SemiBold',
  },
});
