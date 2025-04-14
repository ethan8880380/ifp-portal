import React from 'react';
import { Typography, Grid } from '@material-ui/core';
import {
  Content,
  Header,
  Page,
  ContentHeader,
  SupportButton,
  HeaderLabel,
} from '@backstage/core-components';
import { InfoCard, HeaderTabs } from '@backstage/core-components';

const HomePage = () => {
  const tabs = [
    { label: 'Overview' },
    { label: 'Details' },
    { label: 'Docs' },
  ];

  return (
    <Page themeId="home">
      <Header title="Welcome to Your Backstage App" subtitle="A custom plugin example">
        <HeaderLabel label="Owner" value="Team X" />
        <HeaderLabel label="Lifecycle" value="Alpha" />
      </Header>
      <HeaderTabs selectedIndex={0} tabs={tabs} />
      <Content>
        <ContentHeader title="Home Page">
          <SupportButton>This is a custom home page for your Backstage instance.</SupportButton>
        </ContentHeader>
        <Grid container spacing={3} direction="column">
          <Grid item>
            <InfoCard title="Example Card">
              <Typography variant="body1">
                This is an example of an InfoCard component from Backstage core components.
              </Typography>
            </InfoCard>
          </Grid>
          <Grid item>
            <InfoCard title="Getting Started">
              <Typography variant="body1">
                To customize this page, edit the <code>HomePage.js</code> file.
              </Typography>
            </InfoCard>
          </Grid>
        </Grid>
      </Content>
    </Page>
  );
};

export default HomePage;