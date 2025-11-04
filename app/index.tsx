import { useMutation, useQuery } from "convex/react";
import { Fragment, useEffect, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DraggableFlatList, {
  RenderItemParams,
} from "react-native-draggable-flatlist";

import ListEmpty from "@/components/ListEmpty";
import ListFooter from "@/components/ListFooter";
import Loader from "@/components/Loader";
import StatusSwitcher from "@/components/StatusSwitcher";
import TodoCard from "@/components/TodoCard";
import { SIZES, themeColors } from "@/constants";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Todo, useMainContext } from "@/providers/MainProvider";
import storage from "@/utils/storage";

export type Status = "all" | "active" | "completed";

export default function Index() {
  const { theme, setTheme } = useMainContext();
  const [todo, setTodo] = useState<string>("");
  const [status, setStatus] = useState<"all" | "active" | "completed">("all");
  const [loading, setLoading] = useState<boolean>(false);
  const iTheme = themeColors[theme];

  const todos = useQuery(api.todos.getTodos) ?? [];
  const createTodo = useMutation(api.todos.createTodo);
  const updateTodo = useMutation(api.todos.updateTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const dueData = Date() + 5;

  const orders = todos.map((todo) => todo.order);

  const [localTodos, setLocalTodos] = useState<Todo[]>(todos);

  useEffect(() => {
    setLocalTodos(todos);
  }, [todos]);

  const handleAddTodo = async () => {
    if (!todo) return Alert.alert("Enter a todo");
    setLoading(true);
    try {
      await createTodo({
        title: todo.trim(),
        dueDate: new Date(dueData).toLocaleDateString(),
        order: orders.length ? Math.max(...orders) + 1 : 1,
      });

      setTodo("");
    } catch (error) {
      console.error("error creating todo: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTodo = async (id: string) => {
    if (!id) return Alert.alert("Invalid ID");
    setLoading(true);
    try {
      const todo = todos.find(({ _id }) => _id === id);
      if (!todo) return Alert.alert("Update failed");

      await updateTodo({
        id: todo._id,
        status: todo.status === "active" ? "completed" : "active",
        order: todo.order,
      });
    } catch (error) {
      console.error("error updating todo: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    if (!id) return Alert.alert("Invalid ID");
    setLoading(true);
    try {
      const todo = todos.find(({ _id }) => _id === id);
      if (!todo) return Alert.alert("Update failed");

      await deleteTodo({
        id: todo._id,
      });
    } catch (error) {
      console.error("error deleting todo: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReorder = async ({ data }: { data: Todo[] }) => {
    setLocalTodos(data); // update locally

    // persist new order to Convex
    try {
      await Promise.all(
        data.map((todo, index) =>
          updateTodo({
            id: todo._id as Id<"todos">,
            order: index + 1, // new order index
          })
        )
      );
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  return (
    <Fragment>
      <View
        style={{
          flex: 1,
          justifyContent: "flex-start",
          alignItems: "center",
          flexDirection: "column",
          backgroundColor: themeColors[theme].secondaryBg,
        }}
      >
        <ImageBackground
          source={
            theme === "dark"
              ? require("../assets/images/dark-bg.png")
              : require("../assets/images/light-bg.png")
          }
          style={{
            height: Platform.OS === "web" ? 300 : 200,
            width: SIZES.width,
            backgroundPosition: "center center",
          }}
        />

        <View
          style={{
            width: Platform.OS === "web" ? 540 : SIZES.width,
            paddingHorizontal: Platform.OS === "web" ? 0 : 24,
            marginTop: Platform.OS === "web" ? -230 : -150,
          }}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Image
              source={require("../assets/images/logo.png")}
              style={{
                height: 20,
                width: 109,
              }}
            />
            <TouchableOpacity
              style={{
                height: 20,
                width: 20,
              }}
              onPress={async () => {
                setTheme((prev) => (prev === "dark" ? "light" : "dark"));
                await storage.saveItem(
                  "theme",
                  theme === "light" ? "dark" : "light"
                );
              }}
            >
              <Image
                source={
                  theme !== "dark"
                    ? require("../assets/images/dark-btn.png")
                    : require("../assets/images/light-btn.png")
                }
                style={{
                  height: 20,
                  width: 20,
                }}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-start",
              alignItems: "center",
              columnGap: 12,
              width: "100%",
              backgroundColor: iTheme.primaryBg,
              height: 48,
              borderRadius: 5,
              paddingHorizontal: 24,
              marginTop: 40,
            }}
          >
            <Image
              style={styles.icon}
              source={
                theme === "light"
                  ? require("../assets/images/uncheck-light.png")
                  : require("../assets/images/uncheck-dark.png")
              }
            />
            <TextInput
              style={{
                color: iTheme.text4,
                fontFamily: "regular",
                fontSize: 18,
                letterSpacing: -0.25,
                flex: 1,
              }}
              placeholder="Create a new todo..."
              placeholderTextColor={iTheme.text2}
              autoComplete="off"
              value={todo}
              onChangeText={(text) => setTodo(text)}
              returnKeyType="done"
              onSubmitEditing={handleAddTodo}
            />
          </View>
          <View>
            <DraggableFlatList
              data={
                status === "all"
                  ? localTodos
                  : localTodos.filter((todo) => todo.status === status)
              }
              keyExtractor={(item) => item._id}
              onDragEnd={handleReorder}
              renderItem={({
                item,
                drag,
                isActive,
                getIndex,
              }: RenderItemParams<Todo>) => (
                <TouchableOpacity
                  activeOpacity={1}
                  onLongPress={drag}
                  disabled={isActive}
                >
                  <TodoCard
                    _id={item._id}
                    title={item.title}
                    status={item.status as "active" | "completed"}
                    order={item.order}
                    style={
                      getIndex() === 0
                        ? { borderTopLeftRadius: 5, borderTopRightRadius: 5 }
                        : {}
                    }
                    onUpdate={handleUpdateTodo}
                    onDelete={handleDeleteTodo}
                  />
                </TouchableOpacity>
              )}
              ListFooterComponent={() => (
                <ListFooter
                  todos={localTodos}
                  status={status}
                  setStatus={setStatus}
                />
              )}
              ListEmptyComponent={() => <ListEmpty />}
              showsVerticalScrollIndicator={false}
              style={{ marginTop: 16 }}
            />
          </View>
          {Platform.OS !== "web" && (
            <StatusSwitcher status={status} setStatus={setStatus} />
          )}
          <Text
            style={{
              fontFamily: "regular",
              fontSize: 14,
              color: iTheme.text2,
              marginTop: 40,
              textAlign: "center",
            }}
          >
            Drag and drop to reorder list
          </Text>
        </View>
      </View>
      {loading && <Loader visible={loading} />}
    </Fragment>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 20,
    height: 20,
  },
  footerText: {
    fontFamily: "regular",
    fontSize: 14,
    letterSpacing: -0.17,
  },
});
