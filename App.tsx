
import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// User data type
type User = {
  fullName: string;
  email: string;
  password: string;
  dob: string;
  phone: string;
};

// Reusable Input Component
type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputFieldProps) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
      />
    </View>
  );
}

// Reusable Button Component
type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

function PrimaryButton({title, onPress}: PrimaryButtonProps) {
  return (
    <Pressable style={styles.primaryButton} onPress={onPress}>
      <Text style={styles.primaryButtonText}>{title}</Text>
    </Pressable>
  );
}

// Main App
function App() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');

  // Array to store multiple users
  const [users, setUsers] = useState<User[]>([]);

  // Signup form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Login form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup Function
  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert('Error', 'Please enter your name, email and password.');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    const alreadyExists = users.some(
      user => user.email.toLowerCase() === cleanEmail,
    );

    if (alreadyExists) {
      Alert.alert('Error', 'This email is already registered.');
      return;
    }

    const newUser: User = {
      fullName: fullName.trim(),
      email: cleanEmail,
      password: password,
      dob: dob,
      phone: phone,
    };

    // Save user in array
    setUsers(previousUsers => [...previousUsers, newUser]);

    // Move to Login screen
    setLoginEmail(cleanEmail);
    setLoginPassword('');
    setScreen('login');

    Alert.alert('Success', 'Registration successful! Please login.');
  };

  // Login Function
  const handleLogin = () => {
    const foundUser = users.find(
      user =>
        user.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Login Failed', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">

          {screen === 'signup' ? (
            // SIGN UP SCREEN
            <View style={styles.mainContainer}>
              <Pressable
                onPress={() => Alert.alert('Sign Up', 'Create your account below.')}>
                <Text style={styles.backArrow}>‹</Text>
              </Pressable>

              <Text style={styles.heading}>Sign up</Text>
              <Text style={styles.subtitle}>
                Create an account to continue
              </Text>

              <InputField
                label="Full Name"
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={setFullName}
              />

              <InputField
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />

              <InputField
                label="Date of Birth"
                placeholder="DD/MM/YYYY"
                value={dob}
                onChangeText={setDob}
              />

              <InputField
                label="Phone Number"
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              <InputField
                label="Set Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <PrimaryButton
                title="Register"
                onPress={handleRegister}
              />

              <View style={styles.bottomTextContainer}>
                <Text style={styles.bottomText}>
                  Already have an account?{' '}
                </Text>
                <Pressable onPress={() => setScreen('login')}>
                  <Text style={styles.linkText}>Login</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            // LOGIN SCREEN
            <View style={styles.mainContainer}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>TM</Text>
              </View>

              <Text style={styles.heading}>Sign in to your Account</Text>
              <Text style={styles.subtitle}>
                Enter your email and password to login
              </Text>

              <InputField
                label="Email"
                placeholder="Enter your email"
                value={loginEmail}
                onChangeText={setLoginEmail}
                keyboardType="email-address"
              />

              <InputField
                label="Password"
                placeholder="Enter your password"
                value={loginPassword}
                onChangeText={setLoginPassword}
                secureTextEntry
              />

              <Pressable
                style={styles.forgotContainer}
                onPress={() =>
                  Alert.alert('Forgot Password', 'Please register a new account if you cannot access your password.')
                }>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </Pressable>

              <PrimaryButton
                title="Log in"
                onPress={handleLogin}
              />

              <View style={styles.bottomTextContainer}>
                <Text style={styles.bottomText}>
                  Don't have an account?{' '}
                </Text>
                <Pressable onPress={() => setScreen('signup')}>
                  <Text style={styles.linkText}>Sign Up</Text>
                </Pressable>
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Styling
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 25,
    paddingBottom: 35,
  },
  backArrow: {
    fontSize: 32,
    color: '#333333',
    marginBottom: 12,
  },
  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#171717',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
    marginBottom: 9,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 9,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    height: 52,
    backgroundColor: '#2864E8',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 27,
  },
  bottomText: {
    fontSize: 13,
    color: '#777777',
  },
  linkText: {
    fontSize: 13,
    color: '#2864E8',
    fontWeight: '600',
  },
  logoContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#EAF0FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  logoText: {
    color: '#2864E8',
    fontSize: 19,
    fontWeight: 'bold',
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 12,
  },
  forgotText: {
    color: '#2864E8',
    fontSize: 13,
  },
});

export default App;
