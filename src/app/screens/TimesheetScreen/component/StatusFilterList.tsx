import React, {useState, useMemo} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';

import {filterDataByStatus} from '../utils';

import Typography from '../../../components/typography';
import colors from '../../../constant/colors';
import FlatSectionList, {FlatSectionListData} from './FlatSectionList';
import {TimesheetStatusFilter} from '../interface';

interface IProps<T> {
  data: FlatSectionListData<T>;
  defaultStatus: TimesheetStatusFilter;
  refreshing: boolean;
  ListEmptyComponent: React.FC;
  onRefresh: () => void;
  renderItem: (
    item: T,
    superStatus: string,
    subSectionId?: number,
    subSection?: string,
  ) => React.ReactElement;
}

const StatusFilterList = <T,>(props: IProps<T>) => {
  const {
    data,
    defaultStatus,
    refreshing,
    ListEmptyComponent,
    onRefresh,
    renderItem,
  } = props;

  const [selectedStatus, setSelectedStatus] =
    useState<TimesheetStatusFilter>(defaultStatus);

  const statusTiles = Object.values(TimesheetStatusFilter).map(text => {
    const isSelected = selectedStatus === text;
    return (
      <TouchableOpacity
        key={text}
        activeOpacity={0.7}
        onPress={() => setSelectedStatus(text)}
        style={[
          styles.tile,
          isSelected ? styles.activeTile : styles.inactiveTile,
        ]}>
        <Typography
          type="text"
          style={[
            styles.tileText,
            isSelected ? styles.activeTileText : styles.inactiveTileText,
          ]}>
          {text}
        </Typography>
      </TouchableOpacity>
    );
  });

  const filteredData = useMemo(() => {
    return filterDataByStatus(data, selectedStatus);
  }, [data, selectedStatus]);

  return (
    <>
      <View style={styles.container}>{statusTiles}</View>
      <FlatSectionList
        data={filteredData}
        refreshing={refreshing}
        ListEmptyComponent={ListEmptyComponent}
        renderItem={renderItem}
        onRefresh={onRefresh}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 5,
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  tile: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTile: {
    backgroundColor: colors.PRIMARY,
    borderColor: colors.PRIMARY,
  },
  inactiveTile: {
    backgroundColor: colors.LIGHT_GREY_BACKGROUND,
    borderColor: colors.GREY_BORDER_COLOR,
  },
  tileText: {
    fontSize: 14,
  },
  activeTileText: {
    fontWeight: 'bold',
    color: colors.WHITE,
  },
  inactiveTileText: {
    fontWeight: 'normal',
    color: colors.SECONDARY,
  },
});

export default StatusFilterList;
