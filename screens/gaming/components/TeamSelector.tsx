import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, FlatList } from 'react-native';
import { top30UEFAClubs, ClubTeam, getClubsByCountry, getClubsByLeague, searchClubs } from '../../../data/top30UEFAClubs';

interface TeamSelectorProps {
  onTeamSelected: (team: ClubTeam) => void;
  selectedTeam?: ClubTeam | null;
}

/**
 * TeamSelector component displays the top 30 UEFA clubs for team selection
 * Features search, filtering by country/league, and team selection
 */
const TeamSelector: React.FC<TeamSelectorProps> = ({ onTeamSelected, selectedTeam }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTeams, setFilteredTeams] = useState<ClubTeam[]>(top30UEFAClubs);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'country' | 'league'>('all');

  /**
   * Handle search input change
   * @param text - Search text
   */
  const handleSearch = (text: string) => {
    setSearchTerm(text);
    if (text.trim() === '') {
      setFilteredTeams(top30UEFAClubs);
    } else {
      const results = searchClubs(text);
      setFilteredTeams(results);
    }
  };

  /**
   * Filter teams by country
   * @param country - Country name
   */
  const filterByCountry = (country: string) => {
    const teams = getClubsByCountry(country);
    setFilteredTeams(teams);
    setSelectedFilter('country');
  };

  /**
   * Filter teams by league
   * @param league - League name
   */
  const filterByLeague = (league: string) => {
    const teams = getClubsByLeague(league);
    setFilteredTeams(teams);
    setSelectedFilter('league');
  };

  /**
   * Reset filters to show all teams
   */
  const resetFilters = () => {
    setFilteredTeams(top30UEFAClubs);
    setSearchTerm('');
    setSelectedFilter('all');
  };

  /**
   * Handle team selection
   * @param team - Selected team
   */
  const selectTeam = (team: ClubTeam) => {
    onTeamSelected(team);
    setIsModalVisible(false);
  };

  /**
   * Render team item in the list
   * @param item - Team data
   * @param index - Item index
   */
  const renderTeamItem = ({ item, index }: { item: ClubTeam; index: number }) => (
    <TouchableOpacity
      style={[
        styles.teamItem,
        selectedTeam?.id === item.id && styles.selectedTeamItem
      ]}
      onPress={() => selectTeam(item)}
    >
      <View style={styles.teamRank}>
        <Text style={styles.rankText}>#{index + 1}</Text>
      </View>
      
      <View style={styles.teamInfo}>
        <Text style={styles.teamName}>{item.name}</Text>
        <Text style={styles.teamDetails}>
          {item.country} • {item.league}
        </Text>
      </View>
      
      <View style={styles.coefficientContainer}>
        <Text style={styles.coefficientText}>{item.coefficient}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selectorButton}
        onPress={() => setIsModalVisible(true)}
      >
        <Text style={styles.selectorButtonText}>
          {selectedTeam ? `⚽ ${selectedTeam.name}` : '⚽ Select Team'}
        </Text>
        <Text style={styles.selectorSubtext}>
          {selectedTeam ? `${selectedTeam.country} • ${selectedTeam.league}` : 'Choose from top 30 UEFA clubs'}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🏆 Top 30 UEFA Clubs</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setIsModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Text style={styles.searchLabel}>Search Teams:</Text>
            <Text style={styles.searchInput}>
              {searchTerm || 'Type team name, country, or league...'}
            </Text>
          </View>

          {/* Filter Buttons */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
            <TouchableOpacity
              style={[styles.filterButton, selectedFilter === 'all' && styles.activeFilter]}
              onPress={resetFilters}
            >
              <Text style={styles.filterButtonText}>All Teams</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => filterByCountry('England')}
            >
              <Text style={styles.filterButtonText}>🇬🇧 England</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => filterByCountry('Spain')}
            >
              <Text style={styles.filterButtonText}>🇪🇸 Spain</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => filterByCountry('Italy')}
            >
              <Text style={styles.filterButtonText}>🇮🇹 Italy</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => filterByCountry('Germany')}
            >
              <Text style={styles.filterButtonText}>🇩🇪 Germany</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => filterByCountry('France')}
            >
              <Text style={styles.filterButtonText}>🇫🇷 France</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Teams List */}
          <FlatList
            data={filteredTeams}
            renderItem={renderTeamItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.teamsList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </Modal>
    </View>
  );
};

export default TeamSelector;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  selectorButton: {
    backgroundColor: '#001f2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  selectorButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  selectorSubtext: {
    fontSize: 14,
    color: '#ade8f4',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#023047',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#4cc9f0',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    backgroundColor: '#f72585',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#4cc9f0',
  },
  searchLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: '#001f2e',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#ade8f4',
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  filterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#4cc9f0',
  },
  filterButton: {
    backgroundColor: '#001f2e',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  activeFilter: {
    backgroundColor: '#4cc9f0',
  },
  filterButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  teamsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  teamItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#001f2e',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  selectedTeamItem: {
    backgroundColor: 'rgba(76, 201, 240, 0.2)',
    borderColor: '#ffc107',
  },
  teamRank: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4cc9f0',
  },
  teamInfo: {
    flex: 1,
    marginLeft: 15,
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  teamDetails: {
    fontSize: 14,
    color: '#ade8f4',
  },
  coefficientContainer: {
    alignItems: 'center',
  },
  coefficientText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffc107',
  },
});
