import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FilterType } from '../types/task';

interface FilterBarProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function FilterBar({ currentFilter, onFilterChange }: FilterBarProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.value}
          style={[
            styles.filterButton,
            currentFilter === filter.value && styles.activeFilter,
          ]}
          onPress={() => onFilterChange(filter.value)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.filterText,
              currentFilter === filter.value && styles.activeFilterText,
            ]}
          >
            {filter.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 6,
    backgroundColor: '#fff',
    gap: 12,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  activeFilter: {
    backgroundColor: '#8B4513',
  },
  filterText: {
    fontSize: 13,
    fontFamily: 'Montserrat-Medium',
    color: '#666',
  },
  activeFilterText: {
    color: '#fff',
    fontFamily: 'Montserrat-SemiBold',
  },
});
