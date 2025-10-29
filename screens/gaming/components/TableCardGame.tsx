import { View, Text, StyleSheet, Button, TouchableOpacity, Modal, Alert, TextInput } from "react-native";
import { Player, MatchScore } from "../../../types/types";
import { useState, useEffect } from "react";

interface TableCardGameProps {
  players: Player[];
  onMatchDataChange?: (matchData: MatchScore[]) => void;
  initialMatchData?: MatchScore[];
}

const TableCardGame = ({ players, onMatchDataChange, initialMatchData = [] }: TableCardGameProps) => {
  const playerNames = players.map(player => player.name);
  const tableHeads = ['Match', ...playerNames, 'Action'];
  const [tableData, setTableData] = useState<MatchScore[]>(initialMatchData);
  const [editingRowIndex, setEditingRowIndex] = useState<number | null>(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<number | null>(null);
  const [isInternalChange, setIsInternalChange] = useState(false);

  /**
   * Sync with initialMatchData only when NOT an internal change
   * This prevents loops - only sync from parent when parent updates for OTHER reasons
   */
  useEffect(() => {
    if (!isInternalChange && JSON.stringify(tableData) !== JSON.stringify(initialMatchData)) {
      setTableData(initialMatchData);
    }
  }, [initialMatchData]);

  /**
   * Notify parent component when match data changes
   */
  useEffect(() => {
    if (onMatchDataChange) {
      setIsInternalChange(true);
      onMatchDataChange(tableData);
      // Reset flag after a brief delay
      setTimeout(() => setIsInternalChange(false), 100);
    }
  }, [tableData]);

  /**
   * Update existing matches when players list changes
   * New players get default score of 0
   */
  useEffect(() => {
    if (tableData.length > 0) {
      const updatedMatches = tableData.map(row => {
        const matchLabel = row[0];
        const existingScores = row.slice(1) as number[];
        const currentPlayerCount = players.length;
        
        // Adjust scores to match current player count
        if (currentPlayerCount !== existingScores.length) {
          if (currentPlayerCount > existingScores.length) {
            // Add new players with score 0
            const additionalScores = new Array(currentPlayerCount - existingScores.length).fill(0);
            return [matchLabel, ...existingScores, ...additionalScores] as MatchScore;
          } else {
            // Remove extra player scores
            const trimmedScores = existingScores.slice(0, currentPlayerCount);
            return [matchLabel, ...trimmedScores] as MatchScore;
          }
        }
        
        return row;
      });
      
      setTableData(updatedMatches);
    }
  }, [players.length]);
  
  /**
   * Add a new match row with label and scores for each player
   */
  const addRow = () => {
    const matchLabel = `Match ${tableData.length + 1}`;
    const scores = players.map(player => 0); // Initialize scores to 0
    setTableData([...tableData, [matchLabel, ...scores]]);
  }

  /**
   * Show confirmation dialog before deleting a row
   * @param index - The index of the row to delete
   */
  const confirmDelete = (index: number) => {
    setRowToDelete(index);
    setDeleteModalVisible(true);
  }

  /**
   * Confirm and execute deletion
   */
  const handleConfirmDelete = () => {
    if (rowToDelete !== null) {
      deleteRow(rowToDelete);
      setDeleteModalVisible(false);
      setRowToDelete(null);
    }
  }

  /**
   * Cancel deletion
   */
  const handleCancelDelete = () => {
    setDeleteModalVisible(false);
    setRowToDelete(null);
  }

  /**
   * Delete a specific match row
   * @param index - The index of the row to delete
   */
  const deleteRow = (index: number) => {
    const newTableData = tableData.filter((_, i) => i !== index);
    setTableData(newTableData);
  }

  /**
   * Start editing a row
   * @param index - The index of the row to edit
   */
  const startEditing = (index: number) => {
    setEditingRowIndex(index);
  }

  /**
   * Cancel editing
   */
  const cancelEditing = () => {
    setEditingRowIndex(null);
  }

  /**
   * Update a score in the table data
   * @param rowIndex - The row being edited
   * @param playerIndex - Which player's score (0-based, excluding match label)
   * @param value - The new score value
   */
  const updateScore = (rowIndex: number, playerIndex: number, value: string) => {
    const numValue = parseInt(value) || 0;
    const newTableData = [...tableData];
    const row = [...newTableData[rowIndex]];
    row[playerIndex + 1] = numValue; // +1 to skip match label
    newTableData[rowIndex] = row as MatchScore;
    setTableData(newTableData);
  }

  /**
   * Get the winning score for a row
   * @param row - The row data
   * @returns The maximum score in the row
   */
  const getWinningScore = (row: MatchScore): number => {
    const scores = row.slice(1) as number[];
    return Math.min(...scores);
  }

  return (
    <View style={styles.tableContainer}>
      <View style={styles.addMatch}>
        <Button title="Add Match" onPress={addRow} />
      </View>
      <View style={styles.table}>
        {/* Header Row */}
        <View style={styles.tableRow}>
          {tableHeads.map((head, index) => (
            <View key={index} style={styles.tableCell}>
              <Text style={styles.tableHead}>{head}</Text>
            </View>
          ))}
        </View>
        
        {/* Data Rows */}
        {tableData.map((row, rowIndex) => {
          const isEditing = editingRowIndex === rowIndex;
          const winningScore = getWinningScore(row);
          
          return (
            <View key={rowIndex} style={[styles.tableRow, editingRowIndex === rowIndex && styles.editingRow]}>
              {row.map((cellData, cellIndex) => {
                const isScoreColumn = cellIndex > 0 && cellIndex <= players.length;
                const playerIndex = cellIndex - 1;
                const isWinner = !isEditing && isScoreColumn && cellData === winningScore && cellData !== 0;
                
                return (
                  <View key={cellIndex} style={[
                    styles.tableCell,
                    isWinner && styles.winnerCell
                  ]}>
                    {isEditing && isScoreColumn ? (
                      <TextInput
                        style={styles.scoreInput}
                        value={cellData.toString()}
                        onChangeText={(value) => updateScore(rowIndex, playerIndex, value)}
                        keyboardType="numeric"
                      />
                    ) : (
                      <Text style={[
                        styles.tableRowText,
                        isWinner && styles.winnerText
                      ]}>{cellData}</Text>
                    )}
                  </View>
                );
              })}
              <View style={styles.tableCell}>
                {editingRowIndex === rowIndex ? (
                  <TouchableOpacity 
                    onPress={cancelEditing}
                    style={[styles.actionButton, styles.saveButton]}
                  >
                    <Text style={styles.actionText}>Done</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.actionContainer}>
                    <TouchableOpacity 
                      onPress={() => startEditing(rowIndex)}
                      style={styles.actionButton}
                    >
                      <Text style={styles.actionText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => confirmDelete(rowIndex)}
                      style={[styles.actionButton, styles.deleteButton]}
                    >
                      <Text style={styles.actionText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Delete</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to delete this match?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={handleCancelDelete}
                style={[styles.modalButton, styles.modalCancelButton]}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirmDelete}
                style={[styles.modalButton, styles.modalDeleteButton]}
              >
                <Text style={styles.modalButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default TableCardGame;

const styles = StyleSheet.create({
  tableContainer: {
    borderRadius: 16,
  },
  table: {
    borderWidth: 1,
    borderColor: '#4cc9f0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#4cc9f0',
  },
  tableCell: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 40,
  },
  tableHead: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  tableRowText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'semibold'
  },
  editingRow: {
    backgroundColor: 'rgba(76, 201, 240, 0.1)',
  },
  winnerCell: {
    backgroundColor: 'rgba(255, 193, 7, 0.3)',
    borderLeftWidth: 3,
    borderLeftColor: '#ffc107',
  },
  winnerText: {
    color: '#ffc107',
    fontWeight: 'bold',
    fontSize: 14,
  },
  scoreInput: {
    width: '80%',
    padding: 5,
    borderWidth: 1,
    borderColor: '#4cc9f0',
    borderRadius: 4,
    backgroundColor: '#fff',
    color: '#000',
    textAlign: 'center',
  },
  addMatch: {
    marginBottom: 10,
    width: '100%',
    backgroundColor: '#4cc9f0',
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5,
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#4cc9f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#f72585',
  },
  saveButton: {
    backgroundColor: '#06d6a0',
  },
  cancelButton: {
    backgroundColor: '#ffd60a',
  },
  actionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'semibold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
    padding: 20,
    minWidth: 300,
    maxWidth: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  modalCancelButton: {
    backgroundColor: '#4cc9f0',
    marginRight: 10,
  },
  modalDeleteButton: {
    backgroundColor: '#f72585',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'semibold',
  }
})