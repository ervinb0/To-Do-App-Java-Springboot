module Main where

import Todo
import Data.Time.Calendar (fromGregorian)
import Data.Time.Clock (getCurrentTime, utctDay)

main :: IO ()
main = do
  today <- utctDay <$> getCurrentTime  -- get today's date

  let todos =
        [ Todo 1 "Task 1" "Buy groceries and supplies" (fromGregorian 2025 8 10) "home" False (Just High)
        , Todo 2 "Task 2" "Finish report for work" (fromGregorian 2025 9 29) "work" True (Just Medium)
        , Todo 3 "Task 3" "Walk the dog" (fromGregorian 2025 7 30) "home" False (Just Low)
        , Todo 4 "Task 4" "Prepare for meeting" (fromGregorian 2025 8 2) "work" True Nothing
        , Todo 5 "Task 5" "Clean the house" (fromGregorian 2025 8 3) "home" False (Just Medium)
        ]

  putStrLn "\n=== Filtered Todos (status = incomplete) ==="
  print (filterByStatusString todos "incomplete")

  putStrLn "\n=== Filtered Todos with priority HIGH ==="
  print (filterByPriority todos (Just High))

  putStrLn "\n=== Filtered Todos with priority MEDIUM & (status = complete) ==="
  print (filterByPriority (filterByStatusString todos "completed") (Just Medium))

  putStrLn "\n=== Unique folders ==="
  print (uniqueFolders todos)

  putStrLn "\n=== Todos in folder 'home' ==="
  print (filterByFolder (Just "home") todos)

  putStrLn "\n=== Overdue Todos ==="
  print (filter (isOverdue today) todos)

  putStrLn "\n=== Due Soon Todos (within 2 days) ==="
  print (filter (isDueSoon today) todos)