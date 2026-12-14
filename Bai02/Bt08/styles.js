
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA'
  },
  header: {
    backgroundColor: '#087E8B',
    padding: 20,
    paddingTop: 45,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold'
  },
  headerSub: {
    color: '#D9F3F3',
    marginTop: 5
  },
  menuButton: {
    padding: 8
  },
  banner: {
    margin: 15,
    height: 190,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end'
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    padding: 18,
    backgroundColor: 'rgba(0,0,0,0.25)'
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172B4D',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 10
  },
  categoryRow: {
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  categoryButton: {
    backgroundColor: '#E7ECEF',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    marginHorizontal: 4
  },
  categoryActive: {
    backgroundColor: '#087E8B'
  },
  categoryText: {
    color: '#344054',
    fontWeight: '600'
  },
  categoryTextActive: {
    color: '#FFFFFF'
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3
  },
  cardImage: {
    width: '100%',
    height: 175
  },
  cardContent: {
    padding: 13
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172B4D'
  },
  cardLocation: {
    color: '#667085',
    marginTop: 6
  },
  cardPrice: {
    color: '#087E8B',
    fontWeight: 'bold',
    marginTop: 7
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  heartButton: {
    padding: 8
  },
  detailImage: {
    width: '100%',
    height: 280
  },
  detailContent: {
    padding: 20
  },
  detailTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172B4D'
  },
  detailDescription: {
    fontSize: 16,
    color: '#475467',
    lineHeight: 25,
    marginTop: 15
  },
  primaryButton: {
    backgroundColor: '#087E8B',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  },
  profileBox: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 22,
    borderRadius: 16,
    alignItems: 'center'
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#172B4D'
  },
  profileText: {
    color: '#667085',
    marginTop: 9,
    fontSize: 15
  },
  infoBox: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    margin: 15,
    borderRadius: 14
  },
  infoTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#087E8B',
    marginBottom: 10
  },
  infoText: {
    color: '#475467',
    fontSize: 16,
    lineHeight: 25
  }
});

export default styles;
