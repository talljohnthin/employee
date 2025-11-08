import { getAttendance, getUsers } from "@/api/supabase";
import { AbsentType, AttendanceType, UserType } from "@/types";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Text, View, FlatList, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { format } from "date-fns";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function TabAbsentScreen() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [attendance, setAttendance] = useState<AttendanceType[]>([]);
  const [absent, setAbsent] = useState<AbsentType[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function getUsersOnLoad() {
        const result = await getUsers();

        if (Array.isArray(result)) {
          const formatUsers: UserType[] = result.map((item) => ({
            name: item.name,
            user_id: item.id,
            branch: item.branch,
            dob: "",
          }));

          setUsers(formatUsers);
        } else if (result.error) {
          console.error("Error:", result.error);
        }
      }

      getUsersOnLoad();
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      async function getAttendanceOnLoad() {
        const result = await getAttendance();

        if (Array.isArray(result)) {
          setAttendance(result);
        } else if (result.error) {
          console.error("Error:", result.error);
        }
      }

      getAttendanceOnLoad();
    }, [])
  );

  useEffect(() => {
    if (users) {
      const absences = attendance.map(({ user_id, status, date }) => {
        const user = users.find((user) => Number(user.user_id) === user_id);

        return {
          name: user?.name,
          branch: user?.branch,
          status,
          date,
          userId: user_id,
        } as AbsentType;
      });

      setAbsent(absences);
    }
    return () => {};
  }, [users, attendance]);

  const Item = ({ item }: { item: AbsentType }) => {
    const date = format(new Date(item.date), "MMM d, yyyy");

    return (
      <View className="flex-row border-b border-gray-300 bg-gray-100">
        <Text className="flex-1 px-2 py-4 font-bold text-gray-700">
          {item.name}
        </Text>
        <Text className="flex-1 px-2 py-4 font-bold text-gray-700">
          {item.branch}
        </Text>
        <Text className="flex-1 px-2 py-4 font-bold text-gray-700">{date}</Text>
        <Text className="flex-1 px-2 py-4 font-bold text-gray-700">
          {item.status.toUpperCase()}
        </Text>
        <View className="justify-center">
          <Pressable>
            {({ pressed }) => (
              <FontAwesome
                name="trash"
                size={25}
                color={"light"}
                style={{ opacity: pressed ? 0.5 : 1 }}
              />
            )}
          </Pressable>
        </View>
      </View>
    );
  };

  const renderItem = ({ item }: { item: AbsentType }) => {
    return <Item item={item} />;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="p-4">
        <FlatList
          data={absent
            .slice()
            .sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            )}
          renderItem={renderItem}
          keyExtractor={(item) => item.userId.toString()}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
