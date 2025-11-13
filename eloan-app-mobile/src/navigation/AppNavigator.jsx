import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingScreen from '../screens/LandingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import LoanListScreen from '../screens/LoanListScreen';
import MyLoansScreen from '../screens/MyLoansScreen';
import EMICalculatorScreen from '../screens/EMICalculatorScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SupportScreen from '../screens/SupportScreen';
import TicketDetailScreen from '../screens/TicketDetailScreen';

import AdminDashboard from '../screens/admin/DashboardScreen';
import ManageLoans from '../screens/admin/ManageLoansScreen';
import AddLoan from '../screens/admin/AddLoanScreen';
import EditLoan from '../screens/admin/EditLoanScreen';
import ManageApplications from '../screens/admin/ManageApplicationsScreen';
import ManageSupport from '../screens/admin/ManageSupportScreen';
import ManageUsers from '../screens/admin/ManageUsersScreen';
import ManageAdmins from '../screens/admin/ManageAdminsScreen';
import AdminSettings from '../screens/admin/SettingsScreen';
import SupportTicketDetail from '../screens/admin/SupportTicketDetailScreen';

const Stack = createNativeStackNavigator();
const AdminStack = createNativeStackNavigator();
const UserStack = createNativeStackNavigator();

function UserStackScreen() {
  return (
    <UserStack.Navigator>
      <UserStack.Screen name="LoanList" component={LoanListScreen} />
      <UserStack.Screen name="LoanApplication" component={require('../screens/LoanApplicationScreen').default} />
      <UserStack.Screen name="MyLoans" component={MyLoansScreen} />
      <UserStack.Screen name="RepaymentSchedule" component={require('../screens/RepaymentScheduleScreen').default} />
      <UserStack.Screen name="EMICalculator" component={EMICalculatorScreen} />
      <UserStack.Screen name="Profile" component={ProfileScreen} />
      <UserStack.Screen name="Support" component={SupportScreen} />
      <UserStack.Screen name="TicketDetail" component={TicketDetailScreen} />
    </UserStack.Navigator>
  );
}

function AdminStackScreen() {
  return (
    <AdminStack.Navigator>
      <AdminStack.Screen name="AdminDashboard" component={AdminDashboard} />
      <AdminStack.Screen name="ManageLoans" component={ManageLoans} />
      <AdminStack.Screen name="AddLoan" component={AddLoan} />
      <AdminStack.Screen name="EditLoan" component={EditLoan} />
      <AdminStack.Screen name="ManageApplications" component={ManageApplications} />
      <AdminStack.Screen name="ManageSupport" component={ManageSupport} />
      <AdminStack.Screen name="SupportTicketDetail" component={SupportTicketDetail} />
      <AdminStack.Screen name="ManageUsers" component={ManageUsers} />
      <AdminStack.Screen name="ManageAdmins" component={ManageAdmins} />
      <AdminStack.Screen name="AdminSettings" component={AdminSettings} />
    </AdminStack.Navigator>
  );
}

export default function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : user.role === 'admin' ? (
          <>
            <Stack.Screen name="Admin" component={AdminStackScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="App" component={UserStackScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
