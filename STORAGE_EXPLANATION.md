# How Your Data is Stored and Persisted

## Current Storage: AsyncStorage

Your app is currently using **AsyncStorage** (NOT RxDB) to store game data.

### What is AsyncStorage?

AsyncStorage is React Native's built-in persistent storage solution:
- **Storage Location**: Data is saved as JSON files in the app's document directory on your device
- **Persistence**: Data is written to the device's filesystem
- **Persists After Restart**: ✅ YES - Your data remains after closing the app

### Where Data Lives on Your Device

**iOS:**
```
/var/mobile/Containers/Data/Application/APP_ID/Documents/AsyncStorage/
```

**Android:**
```
/data/data/com.yourapp/databases/AsyncStorage
```

### Answer to Your Question

**Q: If I turn off my app, will the data still be there the next time I run the app?**

**A: ✅ YES! Absolutely!** 

Here's why:

1. **AsyncStorage** writes data to the device's permanent storage (filesystem)
2. Your data is saved every time you:
   - Add a player
   - Add a match
   - Edit scores
3. The data persists in the filesystem even when:
   - App is closed
   - Device is restarted
   - App is killed by system

### How It Works in Your App

```typescript
// 1. You add a match
setTableData([...tableData, newMatch]);

// 2. TableCardGame notifies parent (500ms debounce)
onMatchDataChange(tableData)

// 3. Hook detects change and triggers save
useEffect(() => {
  await saveGameSession(gameType, players, matchData);
}, [players, matchData]);

// 4. AsyncStorage writes to filesystem
await AsyncStorage.setItem('@GamingApp:gameData', JSON.stringify(allSessions));
```

### Storage Structure

Your data is stored as JSON in AsyncStorage under the key `@GamingApp:gameData`:

```json
{
  "gingummy": {
    "gameType": "gingummy",
    "players": [
      { "name": "Alice", "id": 1, "score": [] },
      { "name": "Bob", "id": 2, "score": [] }
    ],
    "matchData": [
      ["Match 1", 0, 2, 5, 3],
      ["Match 2", 3, 0, 7, 2]
    ],
    "createdAt": "2025-10-28T...",
    "updatedAt": "2025-10-28T..."
  }
}
```

### Data Permanence

- ✅ **Survives app restarts** - Yes!
- ✅ **Survives device restarts** - Yes!
- ✅ **Survives app updates** - Usually yes (unless you change the storage key)
- ❌ **Cleared when:** 
  - User manually clears app data
  - User uninstalls the app
  - You call `clearAllGameSessions()` in code

### Testing It Yourself

1. **Add some players and matches**
2. **Close the app completely**
3. **Reopen the app**
4. **Go to the same game** → Your data should be there! 🎉

### Performance

AsyncStorage is:
- **Fast** for small-to-medium amounts of data
- **Asynchronous** - Won't block your UI
- **No limits** on structure - Can store complex nested objects
- **Best for** key-value data like your game sessions

### Comparison: AsyncStorage vs RxDB

| Feature | AsyncStorage (What You're Using) | RxDB (What You Could Use) |
|---------|----------------------------------|----------------------------|
| **Persistence** | ✅ Yes - Filesystem | ✅ Yes - Filesystem (with SQLite) |
| **Setup** | ✅ Simple, built-in | ⚠️ Requires license for SQLite |
| **Querying** | ⚠️ Manual search | ✅ Built-in queries |
| **Real-time** | ❌ Manual updates | ✅ Built-in reactivity |
| **Cost** | ✅ Free | 💰 Premium license required |
| **Performance** | ✅ Good for small data | ✅ Excellent for large data |
| **Best For** | Your use case! | Complex sync requirements |

### Bottom Line

**Your data is safe and will persist!** AsyncStorage writes to permanent storage on your device, so everything you save will be there when you reopen the app.

