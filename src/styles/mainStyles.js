import { StyleSheet } from 'react-native';
import { commonStyles } from './commonStyles';
import { colors, priorityColors, radii, spacing, statusColors } from './theme';

const completedOpacity = 0.4;

export const mainStyles = StyleSheet.create({
  content: {
    ...commonStyles.screenInsets,
    flex: 1,
    paddingTop: spacing.lg,
    gap: 18,
  },
  heading: {
    gap: spacing.xs,
  },
  date: {
    color: colors.secondaryText,
    fontSize: 17,
    fontWeight: '500',
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryCard: {
    flex: 1,
    minHeight: 100,
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: radii.card,
  },
  summaryAll: { backgroundColor: statusColors.all.background },
  summaryInProgress: { backgroundColor: statusColors.inProgress.background },
  summaryCompleted: { backgroundColor: statusColors.completed.background },
  summaryIcon: {
    alignSelf: 'flex-end',
  },
  summaryLabel: {
    color: colors.secondaryText,
    fontSize: 15,
    fontWeight: '500',
  },
  summaryCount: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '700',
  },
  filter: {
    flexDirection: 'row',
  },
  filterTrack: {
    ...StyleSheet.absoluteFill,
    top: 2,
    bottom: 2,
    backgroundColor: colors.neutralControl,
    borderRadius: radii.card,
  },
  filterTab: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.card,
  },
  filterTabSelected: {
    backgroundColor: colors.accent,
  },
  filterLabel: {
    ...commonStyles.actionLabel,
    color: colors.mutedText,
  },
  filterLabelSelected: {
    color: colors.onAccent,
  },
  taskLists: {
    paddingBottom: 92,
    gap: 18,
  },
  taskList: {
    gap: spacing.sm,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
    backgroundColor: colors.surface,
    borderStartWidth: 4,
    borderTopEndRadius: radii.card,
    borderBottomEndRadius: radii.card,
  },
  taskToggle: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.taskToggleBackground,
    borderRadius: radii.round,
  },
  taskInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  taskTitle: commonStyles.actionLabel,
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
  },
  taskMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 6,
  },
  taskMeta: {
    color: colors.taskMeta,
    fontSize: 11,
    lineHeight: 16,
  },
  taskContentCompleted: {
    opacity: completedOpacity,
  },
  addButton: {
    position: 'absolute',
    end: 18,
    bottom: spacing.screen,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radii.round,
    boxShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)',
  },
});

export const taskPriorityStyles = StyleSheet.create({
  high: { borderStartColor: priorityColors.high },
  normal: { borderStartColor: priorityColors.normal },
  low: { borderStartColor: priorityColors.low },
});
