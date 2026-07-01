import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
  },

  subtitle: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 5,
    marginBottom: 25,
    fontSize: 16,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 25,
    elevation: 3,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 4,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 5,
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  taskTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 15,
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },

  statusButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  statusButton: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 3,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },

  pendingActive: {
    backgroundColor: "#FEF3C7",
    borderColor: "#F59E0B",
  },

  processActive: {
    backgroundColor: "#DBEAFE",
    borderColor: "#2563EB",
  },

  completedActive: {
    backgroundColor: "#DCFCE7",
    borderColor: "#22C55E",
  },

  activeText: {
    color: "#111827",
    fontWeight: "bold",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 5,
  },

  actionButton: {
    marginLeft: 15,
  },
});