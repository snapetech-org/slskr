import BlindMix from './BlindMix';
import TrackRepair from './TrackRepair';
import LocalizedText, { LocalizedPluralText } from "../Shared/LocalizedText";
import { interfaceText, interfaceTextProps, useInterfaceLanguage } from "../../lib/interfaceLocale";
import { fetchAlbumCompletion } from '../../lib/musicBrainz';
import { toDisplayError } from '../../lib/errors';
import { useMountedRef } from '../../lib/useMountedRef';
import { formatRegionalNumber, formatSeconds, useRegionalFormat } from '../../lib/util';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  Header,
  Label,
  List,
  Message,
  Segment,
} from 'semantic-ui-react';

const formatDuration = (durationMs) => {
  if (!durationMs) {
    return interfaceText('unknown length');
  }
  return `${formatSeconds(Math.round(durationMs / 1_000))} min`;
};

const asRecords = (value) =>
  (Array.isArray(value) ? value : []).filter(
    (item) => item && typeof item === 'object' && !Array.isArray(item),
  );

const normalizeAlbum = (album, index) => ({
  ...album,
  completedTracks: Number(album.completedTracks) || 0,
  releaseId: album.releaseId || `album-${index}`,
  title: album.title || null,
  totalTracks: Number(album.totalTracks) || 0,
  tracks: asRecords(album.tracks),
});

const AlbumCompletionPanel = ({ disabled, onSearch }) => {
  useInterfaceLanguage();
  useRegionalFormat();
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useMountedRef();
  const requestIdRef = useRef(0);

  const loadAlbums = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    if (disabled) {
      if (mountedRef.current) setAlbums([]);
      return;
    }

    if (!mountedRef.current) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetchAlbumCompletion();
      if (
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        return;
      }
      setAlbums(
        asRecords(response.data?.albums).map(normalizeAlbum),
      );
    } catch (loadError) {
      if (
        mountedRef.current &&
        requestId === requestIdRef.current
      ) {
        console.error(loadError);
        setError(toDisplayError(loadError, 'Unable to load album completion data'));
      }
    } finally {
      if (
        mountedRef.current &&
        requestId === requestIdRef.current
      ) {
        setLoading(false);
      }
    }
  }, [disabled]);

  useEffect(() => {
    void loadAlbums();
  }, [loadAlbums]);

  const albumCount = albums.length;

  const displayAlbums = useMemo(() => albums, [albums]);

  if (disabled) {
    return (
      <Segment
        className="album-completion-segment"
        raised
      >
        <Header as="h4"><LocalizedText source={"Album completion status"} /></Header>
      <BlindMix />
        <TrackRepair disabled onSearch={onSearch} />
        <p><LocalizedText source={"Connect to the server to view album targets and track progress."} /></p>
      </Segment>
    );
  }

  return (
    <Segment
      className="album-completion-segment"
      loading={loading}
      raised
    >
      <Header as="h4">
        <LocalizedText source={"Album completion status"} /><Button
          disabled={loading}
          floated="right"
          onClick={loadAlbums}
          size="mini"
        >
          <LocalizedText source={"Refresh"} /></Button>
      </Header>
      {error && (
        <Message
          content={String(error)}
          negative
        />
      )}
      {!albumCount && !loading && !error && (
        <p>
          <LocalizedText source={"No album targets yet. Resolve a MusicBrainz release or recording to start tracking completion."} /></p>
      )}
      <BlindMix />
      <TrackRepair disabled={disabled} onSearch={onSearch} />
      <div className="album-completion-list">
        {displayAlbums.map((album) => {
          const missingTracks = album.tracks.filter((track) => !track.complete);
          const ratio = album.totalTracks > 0
            ? `${formatRegionalNumber(album.completedTracks)}/${formatRegionalNumber(album.totalTracks)}`
            : `${formatRegionalNumber(0)}/${formatRegionalNumber(0)}`;
          return (
            <Segment
              className="album-summary-segment"
              key={album.releaseId}
            >
              <div className="album-summary-head">
                <Header
                  as="h5"
                  className="album-completion-title"
                >
                  {album.title || <LocalizedText source={"Untitled album"} />}
                  {album.discogsReleaseId && (
                    <Label
                      className="album-track-label"
                      color="orange"
                      size="mini"
                    >
                      <LocalizedText source={"Discogs #"} />{album.discogsReleaseId}
                    </Label>
                  )}
                </Header>
                <div className="album-completion-meta">
                  <span>{album.artist}</span>
                  <span>{album.releaseDate ?? <LocalizedText source={"Unknown date"} />}</span>
                  <span>{ratio} <LocalizedText source={"tracks complete"} /></span>
                </div>
              </div>
              {missingTracks.length > 0 ? (
                <div className="album-missing-tracks">
                  <Header
                    as="h6"
                    className="album-missing-header"
                  >
                    <LocalizedText source={"Missing tracks"} /></Header>
                  <List
                    divided
                    relaxed
                  >
                    {missingTracks.map((track) => (
                      <List.Item
                        className="album-track-row"
                        key={`${album.releaseId}-${track.position}-${track.title}`}
                      >
                        <List.Content>
                          {onSearch && track.title && <Button type="button" disabled={disabled} onClick={() => onSearch([album.artist, album.title, track.title].filter(Boolean).join(" ").slice(0, 240))}><LocalizedText source="Search this track" /></Button>}
                          <List.Header>
                                {formatRegionalNumber(track.position)}. {track.title}
                            {track.matches?.length > 0 && (
                              <Label
                                className="album-track-label"
                                color="blue"
                                size="tiny"
                              >
                                <LocalizedPluralText
                                  count={track.matches.length}
                                  other="fingerprint matches"
                                  singular="fingerprint match"
                                  values={{ count: formatRegionalNumber(track.matches.length) }}
                                />
                              </Label>
                            )}
                          </List.Header>
                          <List.Description>
                            <LocalizedText source={"Recording ID:"} />{" "}{track.recordingId ?? interfaceText('unknown')} ·{' '}
                            {formatDuration(track.durationMs)}
                          </List.Description>
                        </List.Content>
                      </List.Item>
                    ))}
                  </List>
                </div>
              ) : (
                <Label
                  color="teal"
                  size="mini"
                >
                  <LocalizedText source={"Album complete"} /></Label>
              )}
            </Segment>
          );
        })}
      </div>
    </Segment>
  );
};

export default AlbumCompletionPanel;
