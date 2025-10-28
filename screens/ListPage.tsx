import { useState, useEffect } from 'react';
import { StyleSheet, View, Button, FlatList, Text } from 'react-native';
import PlanetItem from '../components/PlanetItem';
import { Planet, PlanetsResponse } from '../types/types';

/**
 * ListPage component displays a paginated list of planets
 * Fetches data from Star Wars API and displays in a 3-column grid
 */
function ListPage() {
  const [data, setData] = useState<Planet[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://swapi.dev/api/planets/?page=" + page)
      const data: PlanetsResponse = await response.json();
      setData(data.results);
      setTotalPages(Math.ceil(data.count / 10))
    }
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://swapi.dev/api/planets/?page=" + page)
      const data: PlanetsResponse = await response.json();
      setData(data.results);
    }
    fetchData();
  }, [page])

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text>Current page: {page}</Text>
        <Text>Page total: {totalPages}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonPage}>
          <Button title='Previous' onPress={() => setPage(page - 1)} disabled={page <= 1} />
        </View>
        <View style={styles.buttonPage}>
          <Button title='Next' onPress={() => setPage(page + 1)} disabled={page >= totalPages} />
        </View>
      </View>
      <View style={styles.listContent}>
        <FlatList
          data={data}
          numColumns={3}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item, index }) => <PlanetItem data={item} pos={index} />}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  info: {
    alignItems: 'center',
    width: '100%',
    padding: 10,
    backgroundColor: 'lightgray',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    padding: 10,
    gap: 8
  },
  listContent: {
    flex: 1,
    padding: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  buttonPage: {
    flex: 1,
    width: '40%',
    borderRadius: 20
  }
});

export default ListPage;

