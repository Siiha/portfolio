import { useEffect, useState } from 'react';
import { Link } from 'react-router';
export default function Project({
  title,
  description,
  repository,
}: {
  title: string
  description: string
  repository: string
}) {
  const [lastUpdated, setLastUpdated] = useState<string>()

  useEffect(() => {
    const match = repository.match(
      /github\.com\/([^/]+)\/([^/#]+)(?:\/|$)/i,
    )

    if (!match) return

    const [, owner, repo] = match
    const cleanRepo = repo.replace(/\.git$/, '')

    fetch(`https://api.github.com/repos/${owner}/${cleanRepo}`)
      .then((response) => {
        if (!response.ok) throw new Error('Repository not found')
        return response.json()
      })
      .then((data) => setLastUpdated(data.pushed_at))
      .catch(() => setLastUpdated(undefined))
  }, [repository])

  return (
    <Link to={repository} target="_blank" rel="noopener noreferrer">
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>
      </p>
      {lastUpdated && (
        <p>
          Last updated:{' '}
          {new Date(lastUpdated).toLocaleDateString()}
        </p>
      )}
    </div>
    </Link>
  )
}