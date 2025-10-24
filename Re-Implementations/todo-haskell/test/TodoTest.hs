module Main where

import Todo
import Data.Maybe (fromJust)
import Data.Time (getCurrentTime, utctDay)

sampleTodos :: [Todo]
sampleTodos =
  [ Todo 1 "Task A" "Finish the article" (fromJust $ parseDate "2025-08-01") "work" False (Just High)
  , Todo 2 "Task B" "Buy groceries" (fromJust $ parseDate "2025-08-03") "home" True (Just Low)
  , Todo 3 "Task C" "Weekly planning" (fromJust $ parseDate "2025-07-30") "work" False (Just Medium)
  , Todo 4 "Task D" "Misc task" (fromJust $ parseDate "2025-08-05") "misc" True Nothing -- no priority
  , Todo 5 "Task E" "Meeting with client" (fromJust $ parseDate "2025-09-04") "work" False (Just Medium)
  , Todo 6 "Task F" "Project deadline" (fromJust $ parseDate "2025-08-10") "project" False (Just High)
  ]

testFiltering :: IO ()
testFiltering = do
  putStrLn " Filtering by completion status..."
  putStrLn "All:"
  print $ filterByStatusString sampleTodos "all"

  putStrLn "\nCompleted:"
  print $ filterByStatusString sampleTodos "completed"

  putStrLn "\nIncomplete:"
  print $ filterByStatusString sampleTodos "incomplete"

testPriority :: IO ()
testPriority = do
  putStrLn "\n Filtering by priority HIGH:"
  print $ filterByPriority sampleTodos (Just High)

  putStrLn "\n Filtering by priority MEDIUM:"
  print $ filterByPriority sampleTodos (Just Medium)

  putStrLn "\n Filtering by priority LOW:"
  print $ filterByPriority sampleTodos (Just Low)

  putStrLn "\n Filtering by priority NONE:"
  print $ filterByPriority sampleTodos Nothing

testCombinedFiltering :: IO ()
testCombinedFiltering = do
  putStrLn "\n Incomplete + HIGH Priority:"
  print $ (filterByPriority (filterByStatusString sampleTodos "incomplete") (Just High))
  
  putStrLn "\n Completed + NONE Priority:"
  print $ (filterByPriority (filterByStatusString sampleTodos "completed") Nothing)

  putStrLn "\n Incomplete + MEDIUM Priority:"
  print $ (filterByPriority (filterByStatusString sampleTodos "incomplete") (Just Medium))

  putStrLn "\n Completed + LOW Priority:"
  print $ (filterByPriority (filterByStatusString sampleTodos "completed") (Just Low))

testFolderFiltering :: IO ()
testFolderFiltering = do
  putStrLn "\n Unique folders in sampleTodos:"
  print $ uniqueFolders sampleTodos

  putStrLn "\n Todos in folder 'work':"
  print $ filterByFolder (Just "work") sampleTodos

  putStrLn "\n Todos in folder 'home':"
  print $ filterByFolder (Just "home") sampleTodos

  putStrLn "\n Todos in folder 'misc':"
  print $ filterByFolder (Just "misc") sampleTodos

  putStrLn "\n Todos in folder 'project':"
  print $ filterByFolder (Just "project") sampleTodos

  putStrLn "\n All Todos, not filtered by folder name:"
  print $ filterByFolder Nothing sampleTodos

testDueDates :: IO ()
testDueDates = do
  today <- utctDay <$> getCurrentTime

  putStrLn "\n Overdue Todos:"
  print $ filter (isOverdue today) sampleTodos

  putStrLn "\n Due Soon Todos (within 2 days):"
  print $ filter (isDueSoon today) sampleTodos

main :: IO ()
main = do
  testFiltering
  testPriority
  testCombinedFiltering
  testFolderFiltering
  testDueDates